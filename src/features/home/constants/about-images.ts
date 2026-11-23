import type { ImageStackItem } from '@/components/ui/carousel/image-stack-types';
import founderPhoto from '@/assets/images/founder.png';
import managementPhoto from '@/assets/images/management.png';
import principalPhoto from '@/assets/images/pricipal.png';

export const aboutImages: readonly ImageStackItem[] = [
  { src: founderPhoto, alt: 'Portrait of the PSS founder', label: 'Our founder', width: 547, height: 738, fit: 'contain' },
  {
    src: '/assets/images/hero_banner_skyview_mob.jpg.jpeg',
    desktopSrc: '/assets/images/hero_banner_skyview_pc.jpg.jpeg',
    alt: 'Aerial view of the PSS Public School campus',
    label: 'A place to learn',
    width: 1536,
    height: 2720,
  },
  { src: managementPhoto, alt: 'Portrait representing the PSS management', label: 'School management', width: 585, height: 736, fit: 'contain' },
  { src: principalPhoto, alt: 'Portrait of Mrs. Diana Jacob, Principal of PSS Public School', label: 'Our principal', width: 643, height: 901, fit: 'contain' },
];
