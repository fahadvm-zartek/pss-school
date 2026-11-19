import type { ImageStackItem } from '@/components/ui/carousel/image-stack-types';
import founderPhoto from '@/assets/images/founder.png';
import managementPhoto from '@/assets/images/management.png';
import principalPhoto from '@/assets/images/pricipal.png';

export const aboutImages: readonly ImageStackItem[] = [
  { src: '/assets/school_campus_hero.jpg', alt: 'School campus and sports grounds surrounded by greenery', label: 'Our campus', width: 1376, height: 768 },
  { src: founderPhoto, alt: 'Portrait of the PSS founder', label: 'Our founder', width: 547, height: 738, fit: 'contain' },
  { src: '/assets/images/school-building.jpg', alt: 'The PSS school building in Cherthala', label: 'A place to learn', width: 767, height: 1024 },
  { src: managementPhoto, alt: 'Portrait representing the PSS management', label: 'School management', width: 585, height: 736, fit: 'contain' },
  { src: principalPhoto, alt: 'Portrait of Mrs. Diana Jacob, Principal of PSS Public School', label: 'Our principal', width: 643, height: 901, fit: 'contain' },
];
