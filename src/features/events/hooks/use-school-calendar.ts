import { useState } from 'react';
import { augustDays } from '@/temp/calendar-data';
import type { CalendarEntry } from '@/services/school-content-types';

export const useSchoolCalendar = (entries?: CalendarEntry[]) => {
  const [month, setMonth] = useState(() => entries ? new Date() : new Date(2024, 7, 1));
  const [selectedDate, setSelectedDate] = useState<number | null>(entries ? null : 15);
  const currentMonthIndex = month.getMonth();
  const currentYear = month.getFullYear();
  const firstDay = new Date(currentYear, currentMonthIndex, 1).getDay();
  const totalDays = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
  const monthPrefix = currentYear + '-' + String(currentMonthIndex + 1).padStart(2, '0') + '-';
  const days = Array.from({ length: firstDay + totalDays }, (_, i) => {
    const day = i - firstDay + 1;
    if (day < 1) return { day: null, events: [] };
    const date = monthPrefix + String(day).padStart(2, '0');
    const fallbackEvent = !entries && monthPrefix === '2024-08-' ? augustDays.find((entry) => entry.day === day)?.event : undefined;
    const events = entries?.filter((entry) => entry.date === date).map((entry) => entry.title) ?? (fallbackEvent ? [fallbackEvent] : []);
    return { day, events };
  });

  const changeMonth = (amount: number) => {
    setMonth(new Date(currentYear, currentMonthIndex + amount, 1));
    setSelectedDate(null);
  };

  return {
    days,
    selectedDate,
    selectedEvents: days.find(({ day }) => day === selectedDate)?.events ?? [],
    currentMonthIndex,
    currentYear,
    setSelectedDate,
    changeMonth,
  };
};
