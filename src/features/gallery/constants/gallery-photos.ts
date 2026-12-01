import type { Content } from '../../../services/school-content-types.ts';

export type GalleryPhoto = Omit<Content['gallery'][number], 'id'> & { id?: string };

export const galleryPhotos: Content['gallery'] = [
  ['childrens-day', "Children's Day"],
  ['cultural-day', 'Cultural Day'],
  ['cultural-fest-day', 'Cultural Fest Day'],
  ['exhibition-events', 'Exhibition Events'],
  ['exhibition', 'Exhibition'],
  ['onam-01', 'Onam Celebrations'],
  ['onam-02', 'Onam Activities'],
  ['sports-day-02', 'Sports Day Activities'],
  ['sports-day-winner', 'Sports Day Winner'],
  ['sports-day', 'Sports Day'],
].map(([id, title]) => ({ id, title, image: '/assets/images/gallery/' + id + '.jpg' }));
