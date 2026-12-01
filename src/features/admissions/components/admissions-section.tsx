import type { FC } from 'react';
import { motion } from 'motion/react';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import AnimatedSection from '@/components/animations/animated-section';
import SectionAction from '@/components/ui/sections/section-action';
import AppLink from '@/components/ui/navigation/app-link';
import { schoolContact } from '@/constants/school-contact';
import { admissionSteps } from '../constants/admission-steps';
import './admissions-background.css';
import admissionsArtwork from './admissions-decoration.svg';

interface AdmissionsSectionProps { onOpenEnquiry: () => void }

const AdmissionsSection: FC<AdmissionsSectionProps> = ({ onOpenEnquiry }) => {
  const reduceMotion = useReducedMotionPreference();

  return (
    <section id="admissions-section" aria-labelledby="admissions-heading" className="admissions-background bubbly-theme school-surface py-20 font-body text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <img src={admissionsArtwork} alt="" className="admissions-photo absolute right-0 top-0 h-72 w-auto max-w-none md:h-full md:w-full md:object-cover" />
      </div>
      <AnimatedSection className="school-container relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <p className="school-eyebrow school-section-label mb-6 text-school-gold">Your next chapter</p>
            <h2 id="admissions-heading" className="max-w-2xl font-editorial text-4xl leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">It begins with<br /><span>a conversation.</span></h2>
          </div>
          <div className="lg:col-span-5">
            <p className="mb-7 max-w-md text-lg leading-relaxed text-white/75">Choosing a school is a personal decision. Get to know our community, ask your questions, and discover whether PSS is the right place for your family.</p>
            <SectionAction variant="light" onClick={onOpenEnquiry}>Admission enquiry</SectionAction>
            <p className="mt-4 text-sm text-white/70">Or speak with us: <AppLink href={schoolContact.phoneHref} className="border-b border-white/40 pb-0.5 text-white">{schoolContact.phone}</AppLink></p>
          </div>
        </div>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {admissionSteps.map((step, index) => (
            <motion.li
              key={step.title}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              transition={{ duration: 0.2 }}
              className="rounded-school-card border border-white/20 bg-white/5 p-6 shadow-school-card hover:border-school-gold/60 hover:bg-white/10"
            >
              <p className="mb-4 text-xs tracking-widest text-school-gold">0{index + 1}</p>
              <h3 className="mb-3 font-editorial text-2xl">{step.title}</h3>
              <p className="max-w-sm text-base leading-relaxed text-white/70">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </AnimatedSection>
    </section>
  );
};

export default AdmissionsSection;
