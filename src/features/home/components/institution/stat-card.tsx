import { useEffect, useRef, useState, type FC } from 'react';
import { useInView } from 'motion/react';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';

export interface StatCardProps {
  endValue: number;
  suffix?: string;
  label: string;
  sublabel: string;
  isVisible: boolean;
  duration?: number;
  delay?: number;
}

const StatCard: FC<StatCardProps> = ({ endValue, suffix = '', label, sublabel, isVisible, duration = 1800, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduceMotion = useReducedMotionPreference();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || !isVisible) {
      setValue(0);
      return;
    }
    if (reduceMotion || duration <= 0) {
      setValue(endValue);
      return;
    }
    let frame = 0;
    let startedAt: number | undefined;
    const tick = (now: number) => {
      startedAt ??= now;
      const progress = Math.min((now - startedAt) / duration, 1);
      setValue(Math.round(endValue * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    const timer = window.setTimeout(() => { frame = requestAnimationFrame(tick); }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [inView, isVisible, reduceMotion, endValue, duration, delay]);

  return (
  <div ref={ref} className="flex min-w-0 flex-col border-school-line px-4 odd:border-r sm:px-6 sm:not-last:border-r sm:odd:border-r-0 sm:odd:not-last:border-r lg:px-10">
    <dt className="mt-2 text-[10px] font-medium leading-relaxed tracking-wide text-school-muted sm:text-xs">{label}</dt>
    <dd aria-label={`${endValue}${suffix}`} className="-order-1 font-editorial text-2xl leading-none tracking-tight text-school-brass tabular-nums sm:text-3xl lg:text-4xl"><span aria-hidden="true">{value}{suffix}</span></dd>
    <dd className="mt-1 text-xs font-semibold leading-relaxed text-school-ink">{sublabel}</dd>
  </div>
  );
};

export default StatCard;
