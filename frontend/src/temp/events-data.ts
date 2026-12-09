import type { EventItem } from '@/features/events/types/event';

export const eventsList: EventItem[] = [
  {
    id: 'annual-day',
    date: 'MAY 19, 2024',
    title: 'Annual Day Celebration 2024',
    description: 'A vibrant celebration of talent, creativity and achievement by our students.',
    image: '/assets/images/journal-celebration.jpg',
    category: 'Celebration',
  },
  {
    id: 'science-exhibition',
    date: 'JUN 28, 2024',
    title: 'Science Exhibition',
    description: 'Our young innovators showcased creative projects at the annual science exhibition.',
    image: '/assets/images/journal-science.jpg',
    category: 'Exhibition',
  },
  {
    id: 'sports-meet',
    date: 'MAR 10, 2024',
    title: 'Sports Meet 2024',
    description: 'A week of energy, teamwork and sportsmanship across various events.',
    image: '/assets/images/journal-sports.jpg',
    category: 'Sports',
  },
  {
    id: 'cultural-fest',
    date: 'FEB 22, 2024',
    title: 'Cultural Fest',
    description: 'A celebration of rich culture through music, dance and art performances.',
    image: '/assets/images/journal-culture.jpg',
    category: 'Arts & Culture',
  },
];
