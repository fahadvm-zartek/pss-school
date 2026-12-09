export interface NoticeItem {
  id: string;
  date: string;
  title: string;
  category: 'Academic' | 'Admission' | 'Event' | 'General';
  isNew?: boolean;
}
