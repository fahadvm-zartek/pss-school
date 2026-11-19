import type { FC } from 'react';
import AnimatedSection from '@/components/animations/animated-section';
import { academicPrograms } from '../constants/academic-programs';
import learningPattern from './learning-pattern.svg';

const AcademicsSection: FC = () => (
  <section id="academics-section" aria-labelledby="academics-heading" className="bubbly-theme school-surface bg-school-ivory bg-left-bottom bg-repeat-y py-12 font-body text-school-ink sm:py-16" style={{ backgroundImage: `url("${learningPattern}")` }}>
    <AnimatedSection className="school-container grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <p className="school-eyebrow school-section-label mb-4 text-school-brass">The learning journey</p>
        <h2 id="academics-heading" className="font-editorial text-4xl leading-tight tracking-tight sm:text-5xl">A foundation for<br /><span>every chapter.</span></h2>
        <p className="school-copy mt-4">From first discoveries to independent thinking, learning at PSS grows with your child.</p>
        <p className="mt-6 border-t border-school-line pt-4 text-xs uppercase tracking-widest text-school-muted">CBSE · Nursery to Class XII</p>
      </div>
      <ol className="space-y-4 lg:col-span-8">
        {academicPrograms.map((program, index) => (
          <li key={program.title} className="school-card grid gap-3 p-5 sm:grid-cols-12 sm:gap-5 sm:p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-school-navy/5 font-editorial text-base text-school-navy sm:col-span-1">0{index + 1}</span>
            <div className="sm:col-span-5">
              <h3 className="font-editorial text-2xl sm:text-3xl">{program.title}</h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-school-muted">{program.detail}</p>
            </div>
            <p className="text-base leading-relaxed text-school-muted sm:col-span-6">{program.description}</p>
          </li>
        ))}
      </ol>
    </AnimatedSection>
  </section>
);

export default AcademicsSection;
