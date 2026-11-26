import { useState, type FC } from 'react';
import { ArrowUpRight, Bell } from 'lucide-react';
import AnimatedSection from '@/components/animations/animated-section';
import SectionAction from '@/components/ui/sections/section-action';
import { eventsList } from '@/temp/events-data';
import SchoolCalendar from './school-calendar';

interface NewsEventsSectionProps {
  onOpenEvent: (eventTitle: string) => void;
  onViewAllEvents: () => void;
  onOpenLiveUpdates: () => void;
  onOpenAdmission: () => void;
}

const journalTabs = [
  { id: 'campus-highlights', label: 'Campus Highlights' },
  { id: 'noticeboard-calendar', label: 'Noticeboard & Calendar' },
] as const;

const NewsEventsSection: FC<NewsEventsSectionProps> = ({ onOpenEvent, onViewAllEvents, onOpenLiveUpdates, onOpenAdmission }) => {
  const [activeTab, setActiveTab] = useState<(typeof journalTabs)[number]['id']>('campus-highlights');

  return (
    <section id="events-section" aria-labelledby="events-heading" className="bubbly-theme school-surface bg-school-paper py-20 font-body text-school-ink sm:py-28">
      <AnimatedSection className="school-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-school-line pb-7">
          <div><p className="school-eyebrow school-section-label mb-5 text-school-brass">The school journal</p><h2 id="events-heading" className="font-editorial text-4xl leading-tight tracking-tight sm:text-5xl">A school, in motion.</h2></div>
          <SectionAction onClick={onViewAllEvents} >All news & events</SectionAction>
        </div>
        <div role="group" aria-label="School journal view" className="mb-6 grid grid-cols-2 gap-1 rounded-2xl border border-school-line bg-school-paper p-1 sm:hidden">
          {journalTabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeTab === id}
              aria-controls={id}
              onClick={() => setActiveTab(id)}
              className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-center text-xs leading-tight text-school-muted hover:bg-school-ivory aria-pressed:bg-school-navy aria-pressed:text-white"
            >
              {id === 'noticeboard-calendar' && <Bell aria-hidden="true" className="size-3.5 shrink-0" />}
              {label}
            </button>
          ))}
        </div>
        <div className="grid gap-8 lg:grid-cols-12">
          <div id="campus-highlights" className={`grid gap-5 sm:grid-cols-2 lg:col-span-8 ${activeTab !== 'campus-highlights' ? 'max-sm:hidden' : ''}`}>
            {eventsList.map((event) => (
              <article key={event.id} className="school-card flex h-full flex-col overflow-hidden">
                <div className="relative">
                  <button type="button" onClick={() => onOpenEvent(event.title)} aria-label={'Read about ' + event.title} className="block w-full rounded-none! overflow-hidden text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-school-navy"><img src={event.image} alt={event.title} loading="lazy" width="600" height="360" className="aspect-[12/5] w-full object-cover" /></button>
                  <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-school-paper px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-school-navy shadow-sm">{event.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-school-muted">{event.date}</p>
                  <h3 className="font-editorial text-xl leading-snug sm:text-2xl"><button type="button" onClick={() => onOpenEvent(event.title)} className="text-left hover:underline decoration-school-brass underline-offset-4">{event.title}</button></h3>
                  <p className="mb-6 mt-3 text-sm leading-relaxed text-school-muted">{event.description}</p>
                  <button type="button" onClick={() => onOpenEvent(event.title)} className="mt-auto inline-flex items-center gap-2 self-start text-xs font-semibold text-school-navy hover:text-school-brass">Read story<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
                </div>
              </article>
            ))}
          </div>
          <aside id="noticeboard-calendar" aria-label="School updates and calendar" className={`space-y-8 lg:col-span-4 ${activeTab !== 'noticeboard-calendar' ? 'max-sm:hidden' : ''}`}>
            <div className="rounded-school-card bg-school-ivory p-6 shadow-school-card sm:p-8">
              <p className="school-eyebrow mb-4 text-school-brass">For our families</p>
              <h3 className="font-editorial text-3xl">The noticeboard.</h3>
              <p className="mb-6 mt-3 text-base leading-relaxed text-school-muted">Circulars, announcements, and important updates from the school office.</p>
              <SectionAction onClick={onOpenLiveUpdates}>PSS Live Updates</SectionAction>
            </div>
            <SchoolCalendar />
            <div className="border-t border-school-line pt-6"><h3 className="mb-3 font-editorial text-2xl">Thinking of joining us?</h3><SectionAction onClick={onOpenAdmission} >Admission enquiry</SectionAction></div>
          </aside>
        </div>
      </AnimatedSection>
    </section>
  );
};

export default NewsEventsSection;
