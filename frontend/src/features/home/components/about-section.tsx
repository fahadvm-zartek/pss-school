import type { FC } from 'react';
import AnimatedSection from '@/components/animations/animated-section';
import SectionAction from '@/components/ui/sections/section-action';
import ImageCardStack from '@/components/ui/carousel/image-card-stack';
import { aboutImages } from '../constants/about-images';
import { institutionStats } from '../constants/institution-stats';
import StatCard from './institution/stat-card';

interface AboutSectionProps { onKnowMore: () => void }

const AboutSection: FC<AboutSectionProps> = ({ onKnowMore }) => (
  <section id="about-section" aria-labelledby="about-heading" className="bubbly-theme school-surface bg-school-paper font-body text-school-ink">
    <AnimatedSection className="school-container pb-6 pt-12 sm:pt-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-school-line pb-4">
        <p className="school-eyebrow school-section-label text-school-brass">Welcome to PSS</p>
        <p className="text-xs tracking-widest text-school-muted">VAYALAR, KERALA · EST. 1985</p>
      </div>
      <div className="grid gap-10 max-sm:gap-6 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <h2 id="about-heading" className="font-editorial text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Rooted in values.<br /><span className="text-school-brass">Looking ahead.</span>
          </h2>
          <p className="school-copy">Established in 1985, Panickaveetil Sir Sebastian Senior Secondary School is a CBSE Senior Secondary school managed by the Panickaveettil Sir Sebestian Charitable Society.</p>
          <p className="school-copy">We believe a good education develops the whole person. Academic learning, character, curiosity, and care for others are part of the same journey.</p>
          <p className="school-copy">School life extends beyond textbooks. Science activities, sport, art, and cultural programmes give students opportunities to ask questions, work together, express their ideas, and discover interests of their own.</p>
          <SectionAction onClick={onKnowMore} className="mt-2 self-start">The PSS story</SectionAction>
        </div>
        <div className="relative lg:col-span-5 lg:col-start-8">
          <ImageCardStack items={aboutImages} className="mx-auto aspect-[1536/2720] w-full max-w-md max-sm:aspect-square max-sm:max-w-xs lg:absolute lg:inset-0 lg:h-full lg:max-w-none lg:aspect-auto" />
        </div>
      </div>
      <dl id="institution-section" className="mt-8 grid grid-cols-2 gap-y-6 border-t border-school-line pt-6 sm:mt-10 sm:grid-cols-4 sm:pt-8">
        {institutionStats.map((stat) => <StatCard key={stat.label} {...stat} isVisible />)}
      </dl>
    </AnimatedSection>
  </section>
);

export default AboutSection;
