import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const [entered, setEntered] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setEntered(true);
      return;
    }
    setEntered(false);
    const frame = window.requestAnimationFrame(() => {
      setEntered(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, reducedMotion]);

  return (
    <div
      style={{
        opacity: entered ? 1 : 0.72,
        filter: !reducedMotion && !entered ? 'blur(2px)' : 'none',
        transition: reducedMotion
          ? 'opacity 140ms ease'
          : 'opacity 220ms var(--ease-out), filter 220ms var(--ease-out)',
      }}
    >
      {children}
    </div>
  );
}
