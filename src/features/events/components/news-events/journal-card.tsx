import { ArrowUpRight } from 'lucide-react';
import type { JournalStory } from '@/services/school-content-types';

export default function JournalCard({ event, onOpen, actionLabel = 'Read story' }: { event: JournalStory; onOpen: () => void; actionLabel?: string }) {
  return (
    <article className="school-card flex h-full flex-col overflow-hidden">
      <div className="relative">
        <button type="button" onClick={() => onOpen()} aria-label={'Read about ' + event.title} className="block w-full rounded-none! overflow-hidden text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-school-navy"><img src={event.image} alt={event.title} loading="lazy" width="600" height="360" className="aspect-[12/5] w-full object-cover" /></button>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-school-paper px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-school-navy shadow-sm">{event.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-school-muted">{event.date}</p>
        <h3 className="font-editorial text-xl leading-snug sm:text-2xl"><button type="button" onClick={() => onOpen()} className="text-left hover:underline decoration-school-brass underline-offset-4">{event.title}</button></h3>
        <p className="mb-6 mt-3 text-sm leading-relaxed text-school-muted">{event.description}</p>
        <button type="button" onClick={onOpen} aria-label={`${actionLabel}: ${event.title}`} aria-haspopup="dialog" className="mt-auto inline-flex items-center gap-2 self-start text-xs font-semibold text-school-navy hover:text-school-brass">{actionLabel}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
      </div>
    </article>
  );
}
