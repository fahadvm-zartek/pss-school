import type { FC } from 'react';
import AnimatedSection from '@/components/animations/animated-section';
import { campusActivities } from '../constants/campus-activities';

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
        <picture>
          <source media="(min-width: 1024px)" srcSet="/assets/images/hero_banner_skyview_pc.jpg.jpeg" />
          <img
            src="/assets/images/hero_banner_skyview_mob.jpg.jpeg"
            alt="Aerial view of the PSS Public School campus"
            loading="lazy"
            className="school-photo aspect-[1536/2720] w-full object-cover shadow-school-card lg:aspect-[16/7]"
          />
        </picture>
        <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-school-muted"><span>The PSS campus · Vayalar, Kerala</span><span>LEARN / PLAY / CREATE</span></figcaption>
      </figure>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {campusActivities.map((activity) => (
          <article key={activity.title} className="rounded-2xl border border-school-line bg-school-paper p-5 text-school-ink">
            <div className="mb-3 flex items-center gap-3 border-b border-school-line pb-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-school-navy/5 text-school-navy"><activity.icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /></span>
              <h3 className="font-editorial text-base leading-snug">{activity.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-school-muted">{activity.description}</p>
          </article>
        ))}
      </div>
    </AnimatedSection>
  </section>
);

export default CampusLifeSection;
