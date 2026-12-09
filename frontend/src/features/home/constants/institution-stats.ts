import { schoolAffiliation } from '@/constants/school-affiliation';
import type { StatCardProps } from '../components/institution/stat-card';

export const institutionStats: Omit<StatCardProps, 'isVisible'>[] = [
  {
    endValue: schoolAffiliation.number,
    label: 'CBSE AFFILIATION',
    sublabel: `School Code: ${schoolAffiliation.schoolCode}`,
    duration: 2200,
    delay: 0,
  },
  {
    endValue: 40,
    suffix: '+',
    label: 'YEARS OF LEGACY',
    sublabel: 'Founded in 1985',
    duration: 1800,
    delay: 150,
  },
  {
    endValue: 100,
    suffix: '%',
    label: 'BOARD PASS RATE',
    sublabel: 'Secondary & Sr. Secondary',
    duration: 1800,
    delay: 300,
  },
  {
    endValue: 3,
    suffix: '-Acre',
    label: 'LUSH GREEN CAMPUS',
    sublabel: 'Cherthala, Kerala',
    duration: 1200,
    delay: 450,
  },
];

