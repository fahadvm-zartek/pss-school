import { useEffect, useRef, useState, type FC } from 'react';
import { motion } from 'motion/react';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import AnimatedSection from '@/components/animations/animated-section';
import { campusActivities } from '../constants/campus-activities';

const CampusActivityCard: FC<{ activity: (typeof campusActivities)[number] }> = ({ activity }) => {
  const iconRef = useRef<HTMLSpanElement>(null);
  const [isInUpperHalf, setIsInUpperHalf] = useState(false);
  const reduceMotion = useReducedMotionPreference();

  useEffect(() => {
    const icon = iconRef.current;
    if (!icon || !('IntersectionObserver' in window)) return;

    let observer: IntersectionObserver;
    const observeUpperHalf = () => {
      observer?.disconnect();
      const inset = Math.round(window.innerHeight / 2);
      observer = new IntersectionObserver(([entry]) => setIsInUpperHalf(entry.isIntersecting), {
        rootMargin: `0px 0px -${inset}px 0px`,
      });
      observer.observe(icon);
    };

    observeUpperHalf();
    window.addEventListener('resize', observeUpperHalf);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observeUpperHalf);
    };
  }, []);

  return (
    <article className="rounded-2xl border border-school-line bg-school-paper p-5 text-school-ink">
      <div className="mb-3 flex items-center gap-3 border-b border-school-line pb-3">
        <motion.span
          ref={iconRef}
          initial={false}
          animate={isInUpperHalf ? { color: activity.color, backgroundColor: activity.background } : { color: '#0f2b5c', backgroundColor: 'rgba(15, 43, 92, 0.05)' }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
        >
          <activity.icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </motion.span>
        <h3 className="font-editorial text-base leading-snug">{activity.title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-school-muted">{activity.description}</p>
    </article>
  );
};

const CampusLifeSection: FC = () => (
  <section id="campus-life-section" aria-labelledby="campus-heading" className="bubbly-theme school-surface bg-school-ivory py-20 font-body text-school-ink sm:py-28">
    <AnimatedSection className="school-container">
      <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <p className="school-eyebrow school-section-label mb-5 text-school-brass">Life beyond the classroom</p>
          <h2 id="campus-heading" className="font-editorial text-4xl leading-tight tracking-tight sm:text-5xl">Room to be curious.<br /><span>Space to belong.</span></h2>
        </div>
        <p className="school-copy max-w-md md:justify-self-end">The school day is made of more than lessons. It is the discoveries, friendships, and small moments that help a young person find their place.</p>
      </div>
      <figure>
        <div className="image-zoom school-photo overflow-hidden shadow-school-card">
          <img
            src="/assets/images/hero-campus-courtyard.jpg"
            alt="Panickaveetil Sir Sebastian Senior Secondary School courtyard and playground"
            loading="lazy"
            className="aspect-video w-full object-cover lg:aspect-[16/7]"
          />
        </div>
        <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-school-muted"><span>The PSS campus · Vayalar, Kerala</span><span>LEARN / PLAY / CREATE</span></figcaption>
      </figure>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {campusActivities.map((activity) => (
          <CampusActivityCard key={activity.title} activity={activity} />
        ))}
      </div>
    </AnimatedSection>
  </section>
);

export default CampusLifeSection;
