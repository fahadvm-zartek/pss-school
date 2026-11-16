export interface EventItem {
  id: string;
  date: string;
  title: string;
  description: string;
  image: string;
  category: string;
  fullDate?: string;
  venue?: string;
}

export interface CalendarEvent {
  day: number;
  month: number; // 0-indexed (7 = August)
  year: number;
  title: string;
  type: 'holiday' | 'exam' | 'event' | 'activity';
  description?: string;
}
