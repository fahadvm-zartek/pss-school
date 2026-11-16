import { navItems } from '@/components/layout/navigation/navigation-config';

const aliases: Record<string, string> = {
  'our institution': 'institution-section',
  'about our school & history': 'about-section',
  'academic excellence': 'academics-section',
  'our campus': 'campus-life-section',
  'all-round development': 'campus-life-section',
  facilities: 'campus-life-section',
  'academic calendar': 'events-section',
  'school events calendar 2024-25': 'events-section',
};

export const resolveHomeSection = (label: string): string | undefined => {
  const normalized = label.trim().toLowerCase();
  return navItems.find((item) => item.label.toLowerCase() === normalized)?.sectionId
    ?? aliases[normalized];
};
