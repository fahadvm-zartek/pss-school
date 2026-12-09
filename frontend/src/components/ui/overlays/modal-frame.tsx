import { useEffect, useRef, type FC, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ModalFrameProps {
  children: ReactNode;
  titleId: string;
  onClose: () => void;
  className?: string;
}

/** Shared presentation and keyboard behavior; form state stays with each feature. */
const ModalFrame: FC<ModalFrameProps> = ({ children, titleId, onClose, className = 'max-w-lg' }) => {
  const panel = useRef<HTMLElement>(null);
  const close = useRef(onClose);
  const reducedMotion = useReducedMotion();
  useEffect(() => { close.current = onClose; }, [onClose]);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusable = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]') ?? []).filter((element) => element.getClientRects().length > 0);
    const frame = requestAnimationFrame(() => (panel.current?.querySelector<HTMLElement>('[autofocus], input') ?? focusable()[0] ?? panel.current)?.focus());
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); close.current(); }
      if (event.key !== 'Tab') return;
      const elements = focusable();
      const first = elements[0];
      const last = elements.at(-1);
      if (!first) { event.preventDefault(); panel.current?.focus(); }
      else if (event.shiftKey && (document.activeElement === first || !panel.current?.contains(document.activeElement))) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !panel.current?.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, []);

  return (
    <div className="bubbly-theme fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-school-ink/65 p-4 font-body text-school-ink sm:p-6" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.section ref={panel} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.16 }} className={'relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto border border-school-line bg-school-paper shadow-xl outline-none ' + className}>
        {children}
      </motion.section>
    </div>
  );
};

export default ModalFrame;
