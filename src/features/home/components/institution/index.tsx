import type { FC } from 'react';
import AnimatedSection from '@/components/animations/animated-section';
import SectionAction from '@/components/ui/sections/section-action';
import StatCard from './stat-card';
import { institutionStats } from '../../constants/institution-stats';

interface InstitutionSectionProps { onViewCertifications?: () => void }

const InstitutionSection: FC<InstitutionSectionProps> = ({ onViewCertifications }) => (
  <section id="institution-section" aria-labelledby="institution-heading" className="bubbly-theme school-surface bg-school-ivory pb-10 pt-16 font-body text-school-ink sm:pb-12">
    <AnimatedSection className="school-container">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-20">
        <figure className="lg:col-span-5">
          <img src="/assets/images/purpose-learning.jpg" alt="Books, an apple, coloured pencils and alphabet blocks on a classroom desk" loading="lazy" width="1200" height="847" className="school-photo aspect-[4/5] w-full object-cover shadow-school-card" />
          <figcaption className="mt-3 flex justify-between gap-4 text-xs text-school-muted"><span>A foundation for lifelong learning</span><span>01 / THE SCHOOL</span></figcaption>
        </figure>
        <div className="lg:col-span-7">
          <p className="school-eyebrow school-section-label mb-6 text-school-brass">An enduring purpose</p>
          <h2 id="institution-heading" className="font-editorial text-4xl leading-tight tracking-tight sm:text-5xl">Four decades of learning.<br />A lifetime of possibility.</h2>
          <div className="school-copy mb-10 mt-6 max-w-xl space-y-5">
            <p>From our beginnings in 1985 to our campus in Vayalar, our purpose remains the same: a value-based education that prepares young people for life.</p>
            <p>We encourage students to ask questions, discover their strengths, and grow in confidence. Through learning, sport, and creative activities, we nurture independent thinking, kindness, and respect for others.</p>
          </div>
          <SectionAction onClick={onViewCertifications}>Registration & CBSE certifications</SectionAction>
        </div>
      </div>
      <dl className="mt-12 grid grid-cols-2 gap-y-8 border-t border-school-line pt-8 sm:mt-16 sm:grid-cols-4 sm:pt-10">
        {institutionStats.map((stat) => <StatCard key={stat.label} {...stat} isVisible />)}
      </dl>
    </AnimatedSection>
  </section>
);

export default InstitutionSection;
