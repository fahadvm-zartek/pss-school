import { useEffect, useRef, useState, type FC } from 'react';
import { useInView } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ImageStackItem } from './image-stack-types';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import ShufflePhotoCard from './shuffle-photo-card';
import { useCardShuffle } from './use-card-shuffle';

interface ImageCardStackProps {
  items: readonly ImageStackItem[];
  className?: string;
}

const ImageCardStack: FC<ImageCardStackProps> = ({ items, className = '' }) => {
  const region = useRef<HTMLDivElement>(null);
  const inView = useInView(region, { amount: 0.25 });
  const reducedMotion = useReducedMotionPreference();
  const { active, busy, phase, departing, held, orderStep, handles, shuffle, release, reset, hold, startDrag } = useCardShuffle(items.length, reducedMotion);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (items.length < 2 || !inView || !pageVisible || reducedMotion || hovered || focused || busy || held) return;
    const timer = window.setTimeout(() => { if (!document.hidden) void shuffle(1); }, 4500);
    return () => window.clearTimeout(timer);
  }, [active, busy, focused, held, hovered, inView, items.length, pageVisible, reducedMotion, shuffle]);

  if (!items.length) return null;
  const current = items[active % items.length];

  return (
    <div ref={region} role="region" aria-roledescription="carousel" aria-label="School photographs" aria-busy={busy} data-shuffle-phase={phase} className={'relative isolate overflow-hidden perspective-distant ' + className} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }} onPointerLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      {items.map((item, index) => {
        const restingDepth = (index - active + items.length) % items.length;
        const depth = phase === 'out' ? (restingDepth - orderStep + items.length) % items.length : restingDepth;
        return <ShufflePhotoCard key={item.src} item={item} index={index} depth={depth} departing={departing === index} busy={busy} reducedMotion={reducedMotion} handleRef={(handle) => { handles.current[index] = handle; }} onShuffle={(direction) => { void shuffle(direction, 0, true); }} onDragStart={startDrag} onRelease={release} onCancel={() => { void reset(); }} onHold={hold} />;
      })}
      <div className="absolute bottom-6 right-6 z-40 sm:bottom-7 sm:right-7">
        <p className="sr-only" aria-live="off">{current.label}<span> {active + 1} / {items.length}</span></p>
        {items.length > 1 && <div className="flex items-center gap-2">
          <button type="button" onClick={() => { void shuffle(-1, 0, false, -1); }} aria-label="Previous school photo" disabled={busy} className="flex h-8 w-8 items-center justify-center rounded-full bg-school-navy/80 text-white hover:bg-school-navy focus-visible:outline-white disabled:opacity-50"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" onClick={() => { void shuffle(1); }} aria-label="Next school photo" disabled={busy} className="flex h-8 w-8 items-center justify-center rounded-full bg-school-navy/80 text-white hover:bg-school-navy focus-visible:outline-white disabled:opacity-50"><ArrowRight className="h-4 w-4" /></button>
        </div>}
      </div>
    </div>
  );
};

export default ImageCardStack;
