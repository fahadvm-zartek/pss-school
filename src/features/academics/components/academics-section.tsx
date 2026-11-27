import { useLayoutEffect, useRef, useSyncExternalStore, type FC } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import { academicPrograms } from '../constants/academic-programs';
import learningPattern from './learning-pattern.svg';

gsap.registerPlugin(ScrollTrigger);

const pinnedLayoutQuery = '(min-width: 1024px) and (min-height: 900px)';
const canPin = () => window.matchMedia(pinnedLayoutQuery).matches;
const subscribeToLayout = (onChange: () => void) => {
  const media = window.matchMedia(pinnedLayoutQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

const AcademicsSection: FC = () => {
  const section = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotionPreference();
  const fitsViewport = useSyncExternalStore(subscribeToLayout, canPin, () => false);
  const pinned = fitsViewport && !reduceMotion;

  useLayoutEffect(() => {
    const element = section.current;
    if (!element || reduceMotion) return;

    const cards = element.querySelectorAll<HTMLElement>('.learning-card');
    const listeners = new AbortController();
    const context = gsap.context(() => {
      gsap.from('.learning-intro', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 80%', once: true },
      });

      if (pinned) {
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: element, start: 'top 96px', end: 'bottom bottom', scrub: true },
        });
        reveal.from(cards, { y: 32, opacity: 0, duration: 1, stagger: 1, ease: 'power2.out' });
      } else {
        cards.forEach((card) => {
          gsap.from(card, {
            y: 24,
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 88%', once: true },
          });
        });
      }

      cards.forEach((card) => {
        const number = card.querySelector('.learning-number');
        if (!number) return;

        const hover = gsap.timeline({ paused: true, defaults: { duration: 0.25, ease: 'power2.out' } });
        hover.to(card, { scale: 1.015 }, 0).to(number, { scale: 1.12 }, 0);
        const options = { signal: listeners.signal };
        card.addEventListener('pointerenter', (event) => {
          if (event.pointerType !== 'touch') hover.play();
        }, options);
        card.addEventListener('pointerleave', () => hover.reverse(), options);
      });
    }, element);

    return () => {
      listeners.abort();
      context.revert();
    };
  }, [pinned, reduceMotion]);

  return (
    <section ref={section} id="academics-section" aria-labelledby="academics-heading" className={`bubbly-theme school-surface bg-school-ivory bg-left-bottom bg-repeat-y font-body text-school-ink ${pinned ? 'min-h-[calc(160svh-6rem)]' : ''}`} style={{ backgroundImage: `url("${learningPattern}")` }}>
      <div className={`school-container grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 ${pinned ? 'sticky top-24' : ''}`}>
        <div className="learning-intro lg:col-span-4">
          <p className="school-eyebrow school-section-label mb-4 text-school-brass">The learning journey</p>
          <h2 id="academics-heading" className="font-editorial text-4xl leading-tight tracking-tight sm:text-5xl">A foundation for<br /><span>every chapter.</span></h2>
          <p className="school-copy mt-4">From first discoveries to independent thinking, learning at PSS grows with your child.</p>
          <p className="mt-6 border-t border-school-line pt-4 text-xs uppercase tracking-widest text-school-muted">CBSE · Play School to Class XII</p>
        </div>
        <ol className="space-y-4 lg:col-span-8">
          {academicPrograms.map((program, index) => (
            <li key={program.title} className="learning-card school-card grid gap-3 p-5 sm:grid-cols-12 sm:gap-5 sm:p-6">
              <span className="learning-number flex h-10 w-10 items-center justify-center rounded-full bg-school-navy/5 font-editorial text-base text-school-navy sm:col-span-1">0{index + 1}</span>
              <div className="sm:col-span-5">
                <h3 className="font-editorial text-2xl sm:text-3xl">{program.title}</h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-school-muted">{program.detail}</p>
              </div>
              <p className="whitespace-pre-line text-base leading-relaxed text-school-muted sm:col-span-6">{program.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default AcademicsSection;
