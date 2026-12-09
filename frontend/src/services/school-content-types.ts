import type { EventItem } from '@/features/events/types/event';
import type { NoticeItem } from '@/features/noticeboard/types/notice';

export type JournalStory = EventItem & { body?: string };
export type SchoolNotice = NoticeItem & { body?: string };
export interface CalendarEntry { id: string; title: string; date: string }

export interface Content {
  stories: JournalStory[];
  gallery: { id: string; title: string; image: string }[];
  notices: SchoolNotice[];
  calendar: CalendarEntry[];
}

export type Collection = keyof Content;
