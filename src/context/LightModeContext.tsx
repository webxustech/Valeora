import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { LightMode } from '../types/content';

const STORAGE_KEY = 'valeora:light-mode';
const VALID_MODES: readonly LightMode[] = ['morning', 'golden', 'nocturne'];

interface LightModeContextValue {
  lightMode: LightMode;
  setLightMode: (mode: LightMode) => void;
}

const LightModeContext = createContext<LightModeContextValue | null>(null);

function readStoredMode(): LightMode {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw && (VALID_MODES as readonly string[]).includes(raw)) {
      return raw as LightMode;
    }
  } catch {
    // Ignore storage errors in private browsing or restricted iframes
  }
  return 'morning';
}

export function LightModeProvider({ children }: { children: ReactNode }) {
  const [lightMode, setLightModeState] = useState<LightMode>(() => readStoredMode());

  useEffect(() => {
    document.documentElement.dataset.lightMode = lightMode;
    try {
      window.localStorage.setItem(STORAGE_KEY, lightMode);
    } catch {
      // Ignore write failures gracefully
    }
  }, [lightMode]);

  const setLightMode = (mode: LightMode) => {
    setLightModeState(mode);
  };

  return (
    <LightModeContext.Provider value={{ lightMode, setLightMode }}>
      {children}
    </LightModeContext.Provider>
  );
}

export function useLightMode(): LightModeContextValue {
  const ctx = useContext(LightModeContext);
  if (!ctx) {
    throw new Error('useLightMode must be used within a LightModeProvider');
  }
  return ctx;
}
