import { useCallback, useEffect, useImperativeHandle, useRef, type FC, type Ref } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent } from 'motion/react';
import { getCardPose, type CardPose, type PhotoCardHandle } from './card-shuffle-motion';
import type { ImageStackItem } from './image-stack-types';

interface ShufflePhotoCardProps {
  item: ImageStackItem;
  index: number;
  depth: number;
  departing: boolean;
  busy: boolean;
  reducedMotion: boolean;
  handleRef: Ref<PhotoCardHandle>;
  onShuffle: (direction: number) => void;
  onDragStart: () => void;
  onRelease: (offset: number, velocity: number, width: number) => void;
  onCancel: () => void;
  onHold: (held: boolean) => void;
}

type CardTransition = { type: 'spring'; stiffness: number; damping: number; mass: number }
  | { type: 'tween'; duration: number; ease: [number, number, number, number] };

const ShufflePhotoCard: FC<ShufflePhotoCardProps> = ({ item, index, depth, departing, busy, reducedMotion, handleRef, onShuffle, onDragStart, onRelease, onCancel, onHold }) => {
  const element = useRef<HTMLElement>(null);
  const dragging = useRef(false);
  const cancelled = useRef(false);
  const suppressTapUntil = useRef(0);
  const running = useRef<Array<{ stop: () => void }>>([]);
  const completePending = useRef<(() => void) | null>(null);
  const initialPose = getCardPose(depth);
  const x = useMotionValue(initialPose.x);
  const y = useMotionValue(initialPose.y);
  const rotate = useMotionValue(initialPose.rotate);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(initialPose.scale);
  const z = useMotionValue(initialPose.z);
  const zIndex = useMotionValue(20 - depth);
  const top = depth === 0 && !departing;

  const stop = useCallback(() => {
    running.current.forEach((animation) => animation.stop());
    completePending.current?.();
    completePending.current = null;
  }, []);

  const moveTo = useCallback(async (pose: CardPose, transition: CardTransition): Promise<void> => {
    stop();
    const options = reducedMotion ? { duration: 0 } : transition;
    const animations = [animate(x, pose.x, options), animate(y, pose.y, options), animate(rotate, pose.rotate, options), animate(rotateY, pose.rotateY, options), animate(scale, pose.scale, options), animate(z, pose.z, options)];
    running.current = animations;
    await new Promise<void>((resolve) => {
      const finish = () => { if (completePending.current === finish) completePending.current = null; resolve(); };
      completePending.current = finish;
      void Promise.all(animations).then(finish, finish);
    });
  }, [reducedMotion, rotate, rotateY, scale, stop, x, y, z]);

  useImperativeHandle(handleRef, () => ({
    focus: () => element.current?.focus({ preventScroll: true }),
    hasFocus: () => document.activeElement === element.current,
    leave: async (direction, velocity) => {
      dragging.current = false;
      const width = element.current?.clientWidth ?? 320;
      const destination = direction * Math.max(width * 1.1, Math.abs(x.get()) + width * 0.15);
      const duration = Math.min(0.34, Math.max(0.22, Math.abs(destination - x.get()) / Math.max(Math.abs(velocity), 950) * 0.7));
      zIndex.set(30);
      await moveTo({ x: destination, y: -20, rotate: direction * 13, rotateY: -direction * 11, scale: 1.025, z: 64 }, { type: 'tween', duration, ease: [0.22, 0.65, 0.3, 1] });
    },
    settle: async (position, behind = false) => {
      dragging.current = false;
      if (behind) zIndex.set(20 - position);
      await moveTo(getCardPose(position), { type: 'spring', stiffness: 260, damping: 24, mass: 0.72 });
    },
  }));

  useEffect(() => {
    if (departing) return;
    zIndex.set(20 - depth);
    void moveTo(getCardPose(depth), { type: 'spring', stiffness: 320, damping: 30, mass: 0.8 });
  }, [depth, departing, moveTo, zIndex]);

  useEffect(() => stop, [stop]);

  useMotionValueEvent(x, 'change', (value) => {
    if (!dragging.current || reducedMotion) return;
    const fraction = Math.max(-1, Math.min(1, value / (element.current?.clientWidth ?? 320)));
    rotate.set(fraction * 12);
    rotateY.set(-fraction * 7);
    z.set(Math.abs(fraction) * 28);
  });

  return (
    <motion.figure ref={element} data-card-index={index} aria-hidden={!top && !departing} role={top ? 'button' : undefined} tabIndex={top ? 0 : -1} aria-label={top ? 'Shuffle photograph: ' + item.label : undefined} aria-disabled={top ? busy : undefined} initial={false} style={{ x, y, rotate, rotateY, scale, z, zIndex }} drag={top && !busy ? 'x' : false} dragMomentum={false}
      onPointerDown={() => { if (top && !busy) { cancelled.current = false; onHold(true); } }}
      onPointerUp={() => onHold(false)}
      onPointerCancel={() => { cancelled.current = true; dragging.current = false; suppressTapUntil.current = performance.now() + 350; onHold(false); onCancel(); }}
      onDragStart={() => { stop(); dragging.current = true; cancelled.current = false; onDragStart(); }}
      onDragEnd={(_, info) => {
        dragging.current = false; suppressTapUntil.current = performance.now() + 350; onHold(false);
        if (cancelled.current) onCancel();
        else onRelease(info.offset.x, info.velocity.x, element.current?.clientWidth ?? 320);
      }}
      onTap={(_, info) => {
        if (!top || busy || performance.now() < suppressTapUntil.current) return;
        const rect = element.current?.getBoundingClientRect();
        const direction = rect && info.point.x !== 0 && info.point.x < rect.left + window.scrollX + rect.width / 2 ? -1 : 1;
        onShuffle(direction);
      }}
      onKeyDown={(event) => {
        if (!top || busy || ![' ', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault(); onShuffle(event.key === 'ArrowLeft' ? -1 : 1);
      }}
      className={'absolute inset-3 origin-bottom touch-pan-y select-none rounded-school-card border border-school-line bg-school-paper p-1 shadow-school-card sm:inset-4 ' + (top && !busy ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none')}>
      <picture className="image-zoom block h-full w-full overflow-hidden rounded-3xl">
        {item.desktopSrc && <source media="(min-width: 1024px)" srcSet={item.desktopSrc} />}
        <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" draggable={false} className={`h-full w-full rounded-3xl ${item.fit === 'contain' ? 'object-contain' : 'object-cover'} ${item.positionClass ?? ''}`} />
      </picture>
    </motion.figure>
  );
};

export default ShufflePhotoCard;
