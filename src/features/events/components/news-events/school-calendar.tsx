import type { FC } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CalendarEntry } from '@/services/school-content-types';
import { monthNames } from '../../constants/calendar';
import { useSchoolCalendar } from '../../hooks/use-school-calendar';

const SchoolCalendar: FC<{ entries?: CalendarEntry[] }> = ({ entries }) => {
  const { days, selectedDate, selectedEvents, currentMonthIndex, currentYear, setSelectedDate, changeMonth } = useSchoolCalendar(entries);
  return (
    <div className="school-card p-5 sm:p-6">
      <h3 className="mb-5 font-editorial text-2xl">School calendar</h3>
      <div className="mb-4 flex items-center justify-between">
        <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month" className="flex h-10 w-10 items-center justify-center hover:bg-school-ivory"><ChevronLeft className="h-4 w-4" /></button>
        <p className="text-sm font-semibold" aria-live="polite">{monthNames[currentMonthIndex]} {currentYear}</p>
        <button type="button" onClick={() => changeMonth(1)} aria-label="Next month" className="flex h-10 w-10 items-center justify-center hover:bg-school-ivory"><ChevronRight className="h-4 w-4" /></button>
      </div>
      <div className="mb-2 grid grid-cols-7 text-center text-[10px] uppercase tracking-wide text-school-muted">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span key={day}>{day}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-sm">
        {days.map((day, index) => day.day === null ? <span key={index} /> : (
          <button key={index} type="button" aria-label={'Select date ' + day.day} aria-pressed={selectedDate === day.day} onClick={() => setSelectedDate(day.day)} className={'mx-auto flex aspect-square w-full max-w-9 items-center justify-center  ' + (selectedDate === day.day ? 'bg-school-navy text-white' : day.events.length ? 'font-semibold text-school-brass hover:bg-school-ivory' : 'hover:bg-school-ivory')}>{day.day}</button>
        ))}
      </div>
      {selectedDate !== null && (
        <p aria-live="polite" className="mt-5 border-l-2 border-school-brass pl-4 text-sm leading-relaxed text-school-muted">
          {monthNames[currentMonthIndex]} {selectedDate}: {selectedEvents.length ? selectedEvents.join(' / ') : 'No events scheduled.'}
        </p>
      )}
    </div>
  );
};

export default SchoolCalendar;
