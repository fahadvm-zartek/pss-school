import type { NoticeItem } from '@/features/noticeboard/types/notice';

export const SAMPLE_NOTICES: NoticeItem[] = [
{
  id: 'n1',
  date: 'Aug 14, 2024',
  title: '78th Independence Day Celebrations & Flag Hoisting Programme Schedule',
  category: 'Event',
  isNew: true,
},
{
  id: 'n2',
  date: 'Aug 10, 2024',
  title: 'First Periodic Assessment (PA-1) Timetable for Classes I to XII',
  category: 'Academic',
  isNew: true,
},
{
  id: 'n3',
  date: 'Aug 04, 2024',
  title: 'CBSE Board Examination Registration 2024-25 for Class X & XII Students',
  category: 'Academic',
  isNew: false,
},
{
  id: 'n4',
  date: 'Jul 28, 2024',
  title: 'Inter-House Athletic & Sports Meet Preliminary Selections Schedule',
  category: 'Event',
  isNew: false,
},
{
  id: 'n5',
  date: 'Jul 20, 2024',
  title: 'School Transport Route Revision & New Bus Pass Issuance Notice',
  category: 'General',
  isNew: false,
},
{
  id: 'n6',
  date: 'Jul 15, 2024',
  title: 'Admission Open for Mid-Term Seats in Selected Grades for 2024-25',
  category: 'Admission',
  isNew: false,
},
];
