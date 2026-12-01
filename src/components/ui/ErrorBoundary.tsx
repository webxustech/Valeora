import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('VALEORA ErrorBoundary caught:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="ground-dark v-grain flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <p className="v-label text-[var(--v-accent)] mb-4">VALEORA Atelier</p>
          <h1 className="v-display-md mb-4">We encountered an unexpected interruption.</h1>
          <p className="v-body text-[var(--v-ink-soft)] mb-8">
            Please reload the page to restore the experience.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="v-pressable h-12 px-6 rounded-[var(--v-radius-sm)] bg-[var(--v-accent)] text-[var(--v-accent-ink)] font-sans text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
