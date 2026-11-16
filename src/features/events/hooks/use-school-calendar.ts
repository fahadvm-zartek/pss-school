import { useState } from 'react';
import type { CalendarDay } from '../types/calendar-day';

export const useSchoolCalendar = () => {
const [selectedDate, setSelectedDate] = useState<number>(15);
const [activeDateMessage, setActiveDateMessage] = useState<string | null>(
  'Aug 15: 78th Independence Day Celebrations & Patriotic Cultural Assembly'
);

// Month navigation state
const [currentMonthIndex, setCurrentMonthIndex] = useState(7); // 7 = August (0-indexed)
const [currentYear, setCurrentYear] = useState(2024);

const handleDateClick = (dayObj: CalendarDay) => {
  if (!dayObj.day) return;
  setSelectedDate(dayObj.day);
  if (dayObj.event) {
    setActiveDateMessage(`Aug ${dayObj.day}: ${dayObj.event}`);
  } else if (dayObj.day === 15) {
    setActiveDateMessage('Aug 15: 78th Independence Day Celebrations & Patriotic Cultural Assembly');
  } else {
    setActiveDateMessage(`Aug ${dayObj.day}: Regular Academic Day & After-School Activity Clubs`);
  }
};

const handlePrevMonth = () => {
  if (currentMonthIndex === 0) {
    setCurrentMonthIndex(11);
    setCurrentYear(currentYear - 1);
  } else {
    setCurrentMonthIndex(currentMonthIndex - 1);
  }
};

const handleNextMonth = () => {
  if (currentMonthIndex === 11) {
    setCurrentMonthIndex(0);
    setCurrentYear(currentYear + 1);
  } else {
    setCurrentMonthIndex(currentMonthIndex + 1);
  }
};

return { selectedDate, activeDateMessage, currentMonthIndex, currentYear, handleDateClick, handlePrevMonth, handleNextMonth };
};
