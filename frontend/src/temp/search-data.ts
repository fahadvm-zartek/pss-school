import { BookOpen, Calendar, Award, UserCheck } from 'lucide-react';
import type { QuickSearchItem } from '@/features/search/types/search-item';

export const QUICK_ITEMS: QuickSearchItem[] = [
{
  title: 'Admissions 2024-25 Criteria & Registration',
  category: 'Admissions',
  description: 'Guidelines for KG, Primary, Secondary and Senior Secondary CBSE streams.',
  icon: UserCheck,
},
{
  title: 'Annual Day Celebration 2024',
  category: 'Events',
  description: 'Vibrant celebration of student talents, cultural arts and awards ceremony.',
  icon: Award,
},
{
  title: 'Senior Secondary Science & Commerce Stream Syllabus',
  category: 'Academics',
  description: 'CBSE curriculum details, laboratory electives and subject combinations.',
  icon: BookOpen,
},
{
  title: 'Academic Calendar 2024-25',
  category: 'Calendar',
  description: 'School term schedules, examination dates, sports meet and national holidays.',
  icon: Calendar,
},
{
  title: 'Science Exhibition & Robotics Workshop',
  category: 'Campus Life',
  description: 'Annual STEM showcase with student working models and demonstrations.',
  icon: Award,
},
];
