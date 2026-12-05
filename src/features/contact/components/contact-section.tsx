import type { FC } from 'react';
import AnimatedSection from '@/components/animations/animated-section';
import AppLink from '@/components/ui/navigation/app-link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { schoolContact } from '@/constants/school-contact';
import contactPattern from './contact-pattern.svg';

const ContactSection: FC = () => (
  <section id="contact-section" aria-labelledby="contact-heading" className="bubbly-theme school-surface bg-school-ivory bg-size-[min(100%,40rem)_auto] bg-bottom-left bg-no-repeat py-20 font-body text-school-ink sm:py-24" style={{ backgroundImage: `url("${contactPattern}")` }}>
    <AnimatedSection className="school-container grid gap-10 lg:grid-cols-12 lg:gap-20">
      <div className="lg:col-span-5">
        <p className="school-eyebrow school-section-label mb-6 text-school-muted">The door is open</p>
        <h2 id="contact-heading" className="font-editorial text-4xl leading-tight tracking-tight sm:text-5xl">Come and<br /><span>meet us.</span></h2>
        <p className="school-copy mt-6 max-w-sm">Questions about school life, admissions, or a visit? We would be happy to hear from you.</p>
      </div>
      <dl className="grid min-w-0 gap-5 sm:grid-cols-2 lg:col-span-7">
        <div className="school-card min-w-0 p-6 sm:p-7">
          <dt className="flex items-center gap-3 text-sm font-bold text-school-muted"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-school-navy/5 text-school-navy"><Phone className="h-5 w-5" aria-hidden="true" /></span>Call</dt>
          <dd className="mt-6"><AppLink href={schoolContact.phoneHref} className="inline-flex flex-wrap items-center gap-3 font-editorial text-xl text-school-navy hover:text-school-brass">{schoolContact.phone}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></AppLink></dd>
        </div>
        <div className="school-card min-w-0 p-6 sm:p-7">
          <dt className="flex items-center gap-3 text-sm font-bold text-school-muted"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-school-brass/10 text-school-brass"><Mail className="h-5 w-5" aria-hidden="true" /></span>Write</dt>
          <dd className="mt-6 min-w-0"><AppLink href={'mailto:' + schoolContact.email} className="break-all text-base font-bold leading-relaxed text-school-navy underline decoration-school-navy/20 underline-offset-4 hover:decoration-school-navy">{schoolContact.email}</AppLink></dd>
        </div>
        <div className="rounded-school-card bg-school-navy p-6 text-school-paper shadow-school-card sm:col-span-2 sm:p-8">
          <dt className="flex items-center gap-3 text-sm font-bold text-school-gold"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><MapPin className="h-5 w-5" aria-hidden="true" /></span>Visit</dt>
          <dd className="mt-6 flex flex-wrap items-end justify-between gap-6"><address className="max-w-xs text-xl font-bold not-italic leading-relaxed">{schoolContact.address}</address><AppLink href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Panickaveetil Sir Sebastian Senior Secondary School, Vayalar, Kerala')} target="_blank" rel="noopener noreferrer" className="school-button-light shrink-0">Find us on the map<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></AppLink></dd>
        </div>
      </dl>
    </AnimatedSection>
  </section>
);

export default ContactSection;
