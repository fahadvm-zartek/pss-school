import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';
const subscribe = (onChange: () => void): (() => void) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};
const getSnapshot = (): boolean => window.matchMedia(query).matches;
const getServerSnapshot = (): boolean => true;

export const useReducedMotionPreference = (): boolean =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
