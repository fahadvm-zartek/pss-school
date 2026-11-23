import { eventsList } from '@/temp/events-data';

export interface GalleryPhoto {
  image: string;
  title: string;
}

export const galleryPhotos: readonly GalleryPhoto[] = [
  ...eventsList,
  { image: '/assets/images/hero_banner_skyview_pc.jpg.jpeg', title: 'PSS campus from above' },
  { image: '/assets/images/school-building.jpg', title: 'PSS school building' },
];
