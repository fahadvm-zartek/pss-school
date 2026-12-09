import { useCallback, useEffect, useRef, useState } from 'react';
import { shouldShuffleCard, type PhotoCardHandle } from './card-shuffle-motion';

export const useCardShuffle = (count: number, reducedMotion: boolean) => {
  const [active, setActive] = useState(0);
  const [busy, setBusy] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'out' | 'return'>('idle');
  const [departing, setDeparting] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const [orderStep, setOrderStep] = useState<1 | -1>(1);
  const handles = useRef<Array<PhotoCardHandle | null>>([]);
  const current = useRef(0);
  const locked = useRef(false);
  const dragging = useRef(false);
  const mounted = useRef(true);
  const focusFrame = useRef<number | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; if (focusFrame.current !== null) cancelAnimationFrame(focusFrame.current); };
  }, []);

  const shuffle = useCallback(async (direction = 1, velocity = 0, fromGesture = false, step: 1 | -1 = 1) => {
    if (locked.current || (dragging.current && !fromGesture) || count < 2) return;
    const handle = handles.current[current.current];
    if (!handle) return;
    locked.current = true;
    dragging.current = false;
    setHeld(false);
    const outgoing = current.current;
    const next = (outgoing + step + count) % count;
    const followFocus = handle.hasFocus();
    const previousFocus = document.activeElement;
    const restoreFocus = () => {
      if (mounted.current && followFocus && document.activeElement === previousFocus) handles.current[next]?.focus();
    };
    if (reducedMotion) {
      current.current = next; setActive(next); locked.current = false;
      focusFrame.current = requestAnimationFrame(restoreFocus);
      return;
    }
    setOrderStep(step); setBusy(true); setDeparting(outgoing); setPhase('out');
    try {
      await handle.leave(direction < 0 ? -1 : 1, velocity);
      if (!mounted.current) return;
      current.current = next; setActive(next); setPhase('return');
      await (handles.current[outgoing] ?? handle).settle((outgoing - next + count) % count, true);
      restoreFocus();
    } finally {
      if (mounted.current) { setBusy(false); setDeparting(null); setPhase('idle'); }
      locked.current = false;
    }
  }, [count, reducedMotion]);

  const reset = useCallback(async () => {
    dragging.current = false;
    setHeld(false);
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    try { await handles.current[current.current]?.settle(0); }
    finally {
      if (mounted.current) setBusy(false);
      locked.current = false;
    }
  }, []);

  const release = (offset: number, velocity: number, width: number) => {
    const direction = Math.abs(offset) >= Math.max(42, width * 0.17) ? Math.sign(offset) : Math.sign(velocity);
    if (shouldShuffleCard(offset, velocity, width)) void shuffle(direction, velocity, true);
    else void reset();
  };

  return { active, busy, phase, departing, held, orderStep, handles, shuffle, release, reset, hold: setHeld, startDrag: () => { dragging.current = true; } };
};
