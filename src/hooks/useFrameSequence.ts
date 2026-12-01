import { useCallback, useEffect, useRef, useState } from 'react';
import { TOTAL_SEQUENCE_FRAMES } from '../data/heroBeats';

export type DecodedFrame = ImageBitmap | HTMLImageElement;

interface UseFrameSequenceOptions {
  totalFrames?: number;
  disabled?: boolean;
  onFrameDecoded?: () => void;
}

interface UseFrameSequenceReturn {
  getFrame: (frameIndex: number) => DecodedFrame | null;
  prioritizeAround: (frameIndex: number) => void;
  readyRatio: number;
  hasFirstFrame: boolean;
  stride: number;
}

interface DeviceBudget {
  stride: number;
  maxCache: number;
  maxConcurrent: number;
  decodeWidth: number;
  initialRunwayFrames: number;
}

function buildFrameUrl(frameIndex: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_SEQUENCE_FRAMES, Math.round(frameIndex)));
  const padded = String(clamped).padStart(4, '0');
  const base = import.meta.env.BASE_URL || '/';
  return `${base}sequence_frames/frame_${padded}.webp`;
}

function detectDeviceBudget(): DeviceBudget {
  if (typeof window === 'undefined') {
    return {
      stride: 1,
      maxCache: 140,
      maxConcurrent: 4,
      decodeWidth: 1920,
      initialRunwayFrames: 12,
    };
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const decodeWidth = Math.min(2560, Math.max(768, Math.ceil(window.innerWidth * dpr)));
  const narrowViewport = window.innerWidth < 768;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const saveData = Boolean(nav.connection?.saveData);
  const slowNet =
    nav.connection?.effectiveType === '2g' || nav.connection?.effectiveType === 'slow-2g';

  if (saveData || slowNet) {
    return {
      stride: 4,
      maxCache: 48,
      maxConcurrent: 2,
      decodeWidth: Math.min(960, decodeWidth),
      initialRunwayFrames: 4,
    };
  }

  if (narrowViewport || lowMemory) {
    return {
      stride: 2,
      maxCache: 72,
      maxConcurrent: 4,
      decodeWidth: Math.min(1200, decodeWidth),
      initialRunwayFrames: 8,
    };
  }

  return {
    stride: 1,
    maxCache: 140,
    maxConcurrent: 4,
    decodeWidth,
    initialRunwayFrames: 12,
  };
}

function isImageBitmap(frame: DecodedFrame): frame is ImageBitmap {
  return typeof ImageBitmap !== 'undefined' && frame instanceof ImageBitmap;
}

async function decodeFrame(
  url: string,
  decodeWidth: number,
  highPriority = false,
): Promise<DecodedFrame> {
  if (typeof window.createImageBitmap === 'function') {
    const fetchOpts: RequestInit & { priority?: 'high' | 'low' | 'auto' } = highPriority
      ? { priority: 'high' }
      : { priority: 'low' };
    const response = await fetch(url, fetchOpts);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const blob = await response.blob();
    try {
      // Decode directly to viewport width to cut GPU RAM 3x-10x without altering original files
      return await createImageBitmap(blob, {
        resizeWidth: decodeWidth,
        resizeQuality: 'medium',
      });
    } catch {
      return createImageBitmap(blob);
    }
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
  onFrameDecoded,
}: UseFrameSequenceOptions = {}): UseFrameSequenceReturn {
  const [budget] = useState<DeviceBudget>(() => detectDeviceBudget());
  const { stride, maxCache, maxConcurrent, decodeWidth, initialRunwayFrames } = budget;
  const [hasFirstFrame, setHasFirstFrame] = useState(false);
  const [readyRatio, setReadyRatio] = useState(0);

  const cacheRef = useRef<Map<number, DecodedFrame>>(new Map());
  const inFlightRef = useRef<Set<number>>(new Set());
  const failedRef = useRef<Set<number>>(new Set());
  const anchorSetRef = useRef<Set<number>>(new Set());
  const targetCenterRef = useRef<number>(1);
  const hasInteractedRef = useRef<boolean>(false);
  const warmupAllowedRef = useRef<boolean>(false);
  const mountedRef = useRef<boolean>(true);
  const loadedCountRef = useRef<number>(0);
  const lastProgressEmitRef = useRef<number>(0);
  const onDecodedRef = useRef(onFrameDecoded);
  onDecodedRef.current = onFrameDecoded;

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
    const targetWarm = anchorSetRef.current.size + initialRunwayFrames;
    setReadyRatio(Math.min(1, loadedCountRef.current / Math.max(1, targetWarm)));
  }, [initialRunwayFrames]);

  const pumpQueueRef = useRef<() => void>(() => {});

  const fetchFrameIndex = useCallback(
    (index: number, highPriority = false) => {
      const snapped = snapToStride(index);
      if (
        cacheRef.current.has(snapped) ||
        inFlightRef.current.has(snapped) ||
        failedRef.current.has(snapped)
      ) {
        return;
      }

      inFlightRef.current.add(snapped);
      decodeFrame(buildFrameUrl(snapped), decodeWidth, highPriority)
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
          onDecodedRef.current?.();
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
    [decodeWidth, emitProgress, evictIfNeeded, snapToStride],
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

    // Always prioritize frame 1 first so LCP is uncontested
    if (needsLoad(1)) {
      fetchFrameIndex(1, true);
      return;
    }

    // Hold off background pre-warming until idle callback or first user scroll
    if (!warmupAllowedRef.current && !hasInteractedRef.current) {
      return;
    }

    const candidates: number[] = [];

    // When user is actively scrolling, prioritize exact proximity window (target +/- 24)
    if (hasInteractedRef.current) {
      const center = snapToStride(targetCenterRef.current);
      for (let offset = 0; offset <= 24; offset += stride) {
        const fwd = center + offset;
        const bwd = center - offset;
        if (fwd <= totalFrames && needsLoad(fwd)) candidates.push(fwd);
        if (offset > 0 && bwd >= 1 && needsLoad(bwd)) candidates.push(bwd);
      }
    }

    // Sparse anchor keyframes across the full 565-frame walkthrough (12 frames)
    for (const anchor of anchorSetRef.current) {
      if (needsLoad(anchor)) candidates.push(anchor);
    }

    // Short initial runway (frames 2..initialRunwayFrames) for instant first scrub
    const runwayEnd = Math.min(totalFrames, 1 + initialRunwayFrames * stride);
    for (let i = 1 + stride; i <= runwayEnd; i += stride) {
      if (needsLoad(i)) candidates.push(i);
    }

    const seen = new Set<number>();
    for (const candidate of candidates) {
      if (inFlight.size >= maxConcurrent) break;
      const s = snapToStride(candidate);
      if (seen.has(s)) continue;
      seen.add(s);
      fetchFrameIndex(s, false);
    }
  }, [disabled, fetchFrameIndex, initialRunwayFrames, maxConcurrent, snapToStride, stride, totalFrames]);

  pumpQueueRef.current = pumpQueue;

  useEffect(() => {
    mountedRef.current = true;

    // 12 evenly spaced keyframe anchors including first and last frames
    const anchors = new Set<number>([1, totalFrames]);
    const step = Math.floor(totalFrames / 11);
    for (let i = step; i < totalFrames; i += step) {
      anchors.add(snapToStride(i));
    }
    anchorSetRef.current = anchors;

    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    if (!disabled) {
      // Load frame 1 immediately; defer sparse warm-up until browser is idle
      pumpQueue();
      const enableWarmup = () => {
        warmupAllowedRef.current = true;
        pumpQueueRef.current();
      };
      if (typeof window.requestIdleCallback === 'function') {
        idleHandle = window.requestIdleCallback(enableWarmup, { timeout: 600 });
      } else {
        timeoutHandle = window.setTimeout(enableWarmup, 250);
      }
    }

    return () => {
      mountedRef.current = false;
      if (idleHandle !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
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
      const snapped = snapToStride(frameIndex);
      if (snapped > 1) {
        hasInteractedRef.current = true;
      }
      targetCenterRef.current = snapped;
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
        cache.delete(target);
        cache.set(target, exact);
        return exact;
      }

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
