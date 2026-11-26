import { eventsList } from '@/temp/events-data';
import principalOfficePhoto from '@/assets/images/image.png';

export interface GalleryPhoto {
  image: string;
  title: string;
}

export const galleryPhotos: readonly GalleryPhoto[] = [
  ...eventsList,
  { image: '/assets/images/hero-campus-courtyard.jpg', title: 'PSS School' },
  { image: principalOfficePhoto, title: 'From the principal’s office' },
];
