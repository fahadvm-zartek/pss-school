import { useState, type FC } from 'react';
import { Bell } from 'lucide-react';
import AnimatedSection from '@/components/animations/animated-section';
import SectionAction from '@/components/ui/sections/section-action';
import type { CalendarEntry, JournalStory } from '@/services/school-content-types';
import JournalCard from './journal-card';
import SchoolCalendar from './school-calendar';

interface NewsEventsSectionProps {
  stories: JournalStory[];
  calendar?: CalendarEntry[];
  onOpenEvent: (story: JournalStory) => void;
  onOpenLiveUpdates: () => void;
  onOpenAdmission: () => void;
}

const journalTabs = [
  { id: 'campus-highlights', label: 'Campus Highlights' },
  { id: 'noticeboard-calendar', label: 'Noticeboard & Calendar' },
] as const;

const NewsEventsSection: FC<NewsEventsSectionProps> = ({ stories, calendar, onOpenEvent, onOpenLiveUpdates, onOpenAdmission }) => {
  const [activeTab, setActiveTab] = useState<(typeof journalTabs)[number]['id']>('campus-highlights');

  return (
    <section id="events-section" aria-labelledby="events-heading" className="bubbly-theme school-surface bg-school-paper py-20 font-body text-school-ink sm:py-28">
      <AnimatedSection className="school-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-school-line pb-7">
          <div><p className="school-eyebrow school-section-label mb-5 text-school-brass">The school journal</p><h2 id="events-heading" className="font-editorial text-4xl leading-tight tracking-tight sm:text-5xl">A school, in motion.</h2></div>
          <SectionAction href="/events/">All news & events</SectionAction>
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
            {stories.length === 0 && <p>No journal stories have been published yet.</p>}
            {stories.slice(0, 4).map((event) => (
              <JournalCard key={event.id} event={event} onOpen={() => onOpenEvent(event)} />
            ))}
          </div>
          <aside id="noticeboard-calendar" aria-label="School updates and calendar" className={`space-y-8 lg:col-span-4 ${activeTab !== 'noticeboard-calendar' ? 'max-sm:hidden' : ''}`}>
            <div className="rounded-school-card bg-school-ivory p-6 shadow-school-card sm:p-8">
              <p className="school-eyebrow mb-4 text-school-brass">For our families</p>
              <h3 className="font-editorial text-3xl">The noticeboard.</h3>
              <p className="mb-6 mt-3 text-base leading-relaxed text-school-muted">Circulars, announcements, and important updates from the school office.</p>
              <SectionAction onClick={onOpenLiveUpdates}>PSS Live Updates</SectionAction>
            </div>
            <SchoolCalendar key={calendar ? 'published' : 'bundled'} entries={calendar} />
            <div className="border-t border-school-line pt-6"><h3 className="mb-3 font-editorial text-2xl">Thinking of joining us?</h3><SectionAction onClick={onOpenAdmission} >Admission enquiry</SectionAction></div>
          </aside>
        </div>
      </AnimatedSection>
    </section>
  );
};

export default NewsEventsSection;
