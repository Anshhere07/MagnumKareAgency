'use client';

import { useCallback, useSyncExternalStore } from 'react';

function subscribe(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
}

function getSnapshot(): number {
  if (typeof window === 'undefined') return 0;
  return window.scrollY;
}

function getServerSnapshot(): number {
  return 0;
}

export function useScrollPosition(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Returns true once `window.scrollY` crosses `threshold`, re-rendering only on state flips.
 */
export function useScrolledPast(threshold = 28): boolean {
  const getBoolSnapshot = useCallback(
    () => (typeof window !== 'undefined' ? window.scrollY > threshold : false),
    [threshold]
  );

  return useSyncExternalStore(subscribe, getBoolSnapshot, () => false);
}
