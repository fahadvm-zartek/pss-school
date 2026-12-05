import type { ImageStackItem } from '@/components/ui/carousel/image-stack-types';
import founderPhoto from '@/assets/images/founder.png';
import managementPhoto from '@/assets/images/management.png';
import principalPhoto from '@/assets/images/pricipal.png';

export const aboutImages: readonly ImageStackItem[] = [
  { src: founderPhoto, alt: 'Portrait of the PSS founder', label: 'Our founder', width: 547, height: 738, fit: 'contain' },
  {
    src: '/assets/images/hero-campus-courtyard.jpg',
    alt: 'Panickaveetil Sir Sebastian Senior Secondary School courtyard and playground',
    label: 'A place to learn',
    width: 1600,
    height: 893,
  },
  { src: managementPhoto, alt: 'Portrait representing the PSS management', label: 'School management', width: 585, height: 736, fit: 'contain' },
  { src: principalPhoto, alt: 'Portrait of Mrs. Diana Jacob, Principal of Panickaveetil Sir Sebastian Senior Secondary School', label: 'Our principal', width: 643, height: 901, fit: 'contain' },
];
