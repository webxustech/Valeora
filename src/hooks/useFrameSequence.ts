import { useCallback, useEffect, useRef, useState } from 'react';
import { TOTAL_SEQUENCE_FRAMES } from '../data/heroBeats';

export type DecodedFrame = ImageBitmap | HTMLImageElement;

interface UseFrameSequenceOptions {
  totalFrames?: number;
  disabled?: boolean;
}

interface UseFrameSequenceReturn {
  getFrame: (frameIndex: number) => DecodedFrame | null;
  prioritizeAround: (frameIndex: number) => void;
  readyRatio: number;
  hasFirstFrame: boolean;
  stride: number;
}

const MAX_CONCURRENT = 6;

function buildFrameUrl(frameIndex: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_SEQUENCE_FRAMES, Math.round(frameIndex)));
  const padded = String(clamped).padStart(4, '0');
  const base = import.meta.env.BASE_URL || '/';
  return `${base}sequence_frames/frame_${padded}.webp`;
}

function detectStride(): { stride: number; maxCache: number } {
  if (typeof window === 'undefined') {
    return { stride: 1, maxCache: 160 };
  }
  const narrowViewport = window.innerWidth < 768;
  const navWithMem = navigator as Navigator & { deviceMemory?: number };
  const lowMemory = typeof navWithMem.deviceMemory === 'number' && navWithMem.deviceMemory <= 4;
  if (narrowViewport || lowMemory) {
    return { stride: 2, maxCache: 80 };
  }
  return { stride: 1, maxCache: 160 };
}

function isImageBitmap(frame: DecodedFrame): frame is ImageBitmap {
  return typeof ImageBitmap !== 'undefined' && frame instanceof ImageBitmap;
}

async function decodeFrame(url: string): Promise<DecodedFrame> {
  if (typeof window.createImageBitmap === 'function') {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const blob = await response.blob();
    return createImageBitmap(blob);
  }

  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image decode failed'));
    img.src = url;
  });
}

export function useFrameSequence({
  totalFrames = TOTAL_SEQUENCE_FRAMES,
  disabled = false,
}: UseFrameSequenceOptions = {}): UseFrameSequenceReturn {
  const [{ stride, maxCache }] = useState(() => detectStride());
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [readyRatio, setReadyRatio] = useState(0);

  // Bounded LRU cache (Map preserves insertion order; delete + set marks MRU)
  const cacheRef = useRef<Map<number, DecodedFrame>>(new Map());
  const inFlightRef = useRef<Set<number>>(new Set());
  const failedRef = useRef<Set<number>>(new Set());
  const anchorSetRef = useRef<Set<number>>(new Set());
  const targetCenterRef = useRef<number>(1);
  const mountedRef = useRef<boolean>(true);
  const loadedCountRef = useRef<number>(0);
  const lastProgressEmitRef = useRef<number>(0);

  const snapToStride = useCallback(
    (index: number) => {
      const clamped = Math.max(1, Math.min(totalFrames, Math.round(index)));
      if (stride === 1) return clamped;
      if (clamped === totalFrames) return totalFrames;
      return Math.min(totalFrames, Math.floor((clamped - 1) / stride) * stride + 1);
    },
    [stride, totalFrames],
  );

  const evictIfNeeded = useCallback(() => {
    const cache = cacheRef.current;
    if (cache.size <= maxCache) return;

    const target = targetCenterRef.current;
    for (const [key, bitmap] of cache.entries()) {
      if (cache.size <= maxCache) break;
      // Preserve keyframe anchors and frames near current playhead
      if (anchorSetRef.current.has(key) || Math.abs(key - target) <= 24) {
        continue;
      }
      if (isImageBitmap(bitmap)) {
        bitmap.close();
      }
      cache.delete(key);
    }
  }, [maxCache]);

  const emitProgress = useCallback(() => {
    const now = performance.now();
    if (now - lastProgressEmitRef.current < 180) return;
    lastProgressEmitRef.current = now;
    const sampleTotal = Math.ceil(totalFrames / stride);
    setReadyRatio(Math.min(1, loadedCountRef.current / Math.max(1, sampleTotal)));
  }, [stride, totalFrames]);

  const pumpQueueRef = useRef<() => void>(() => {});

  const fetchFrameIndex = useCallback(
    (index: number) => {
      const snapped = snapToStride(index);
      if (
        cacheRef.current.has(snapped) ||
        inFlightRef.current.has(snapped) ||
        failedRef.current.has(snapped)
      ) {
        return;
      }

      inFlightRef.current.add(snapped);
      decodeFrame(buildFrameUrl(snapped))
        .then((decoded) => {
          inFlightRef.current.delete(snapped);
          if (!mountedRef.current) {
            if (isImageBitmap(decoded)) decoded.close();
            return;
          }
          cacheRef.current.set(snapped, decoded);
          loadedCountRef.current += 1;
          if (snapped === 1) {
            setHasFirstFrame(true);
          }
          evictIfNeeded();
          emitProgress();
          pumpQueueRef.current();
        })
        .catch(() => {
          inFlightRef.current.delete(snapped);
          failedRef.current.add(snapped);
          if (mountedRef.current) {
            pumpQueueRef.current();
          }
        });
    },
    [emitProgress, evictIfNeeded, snapToStride],
  );

  const pumpQueue = useCallback(() => {
    if (disabled || !mountedRef.current) return;

    const cache = cacheRef.current;
    const inFlight = inFlightRef.current;
    const failed = failedRef.current;

    const needsLoad = (idx: number) => {
      const s = snapToStride(idx);
      return !cache.has(s) && !inFlight.has(s) && !failed.has(s);
    };

    const candidates: number[] = [];

    // Tier 0: Frame 1 + 15 evenly spaced anchors
    if (needsLoad(1)) candidates.push(1);
    for (const anchor of anchorSetRef.current) {
      if (needsLoad(anchor)) candidates.push(anchor);
    }

    // Tier 2 (dynamic proximity around active scroll playhead)
    const center = snapToStride(targetCenterRef.current);
    for (let offset = 0; offset <= 30; offset += stride) {
      const fwd = center + offset;
      const bwd = center - offset;
      if (fwd <= totalFrames && needsLoad(fwd)) candidates.push(fwd);
      if (offset > 0 && bwd >= 1 && needsLoad(bwd)) candidates.push(bwd);
    }

    // Tier 1: Opening runway (frames 2..48)
    for (let i = 1 + stride; i <= Math.min(48, totalFrames); i += stride) {
      if (needsLoad(i)) candidates.push(i);
    }

    // Background gentle sweep across remaining frames (only while cache has room)
    if (candidates.length === 0 && cache.size < maxCache - 12) {
      for (let i = 1; i <= totalFrames; i += stride) {
        if (needsLoad(i)) {
          candidates.push(i);
          if (candidates.length >= MAX_CONCURRENT) break;
        }
      }
    }

    const seen = new Set<number>();
    for (const candidate of candidates) {
      if (inFlight.size >= MAX_CONCURRENT) break;
      const s = snapToStride(candidate);
      if (seen.has(s)) continue;
      seen.add(s);
      fetchFrameIndex(s);
    }
  }, [disabled, fetchFrameIndex, maxCache, snapToStride, stride, totalFrames]);

  pumpQueueRef.current = pumpQueue;

  useEffect(() => {
    mountedRef.current = true;

    // Seed 15 evenly spaced keyframe anchors including first and last frames
    const anchors = new Set<number>([1, totalFrames]);
    const step = Math.floor(totalFrames / 14);
    for (let i = step; i < totalFrames; i += step) {
      anchors.add(snapToStride(i));
    }
    anchorSetRef.current = anchors;

    if (!disabled) {
      pumpQueue();
    }

    return () => {
      mountedRef.current = false;
      // Release GPU memory explicitly on unmount
      for (const frame of cacheRef.current.values()) {
        if (isImageBitmap(frame)) {
          frame.close();
        }
      }
      cacheRef.current.clear();
      inFlightRef.current.clear();
    };
  }, [disabled, pumpQueue, snapToStride, totalFrames]);

  const prioritizeAround = useCallback(
    (frameIndex: number) => {
      targetCenterRef.current = snapToStride(frameIndex);
      if (!disabled) {
        pumpQueue();
      }
    },
    [disabled, pumpQueue, snapToStride],
  );

  const getFrame = useCallback(
    (frameIndex: number): DecodedFrame | null => {
      const cache = cacheRef.current;
      if (cache.size === 0) return null;

      const target = snapToStride(frameIndex);
      const exact = cache.get(target);
      if (exact) {
        // Refresh LRU recency
        cache.delete(target);
        cache.set(target, exact);
        return exact;
      }

      // Nearest-decoded-frame fallback so fast flicks never flash blank
      let bestKey = -1;
      let bestDist = Infinity;
      for (const key of cache.keys()) {
        const dist = Math.abs(key - target);
        if (dist < bestDist) {
          bestDist = dist;
          bestKey = key;
        }
      }
      return bestKey !== -1 ? (cache.get(bestKey) ?? null) : null;
    },
    [snapToStride],
  );

  return {
    getFrame,
    prioritizeAround,
    readyRatio,
    hasFirstFrame,
    stride,
  };
}
