import { eventsList } from '../frontend/src/temp/events-data.ts';
import { SAMPLE_NOTICES } from '../frontend/src/temp/notices-data.ts';
import { augustDays } from '../frontend/src/temp/calendar-data.ts';
import { galleryPhotos } from '../frontend/src/features/gallery/constants/gallery-photos.ts';
import type { Content } from '../frontend/src/services/school-content-types.ts';

export const initialContent: Content = {
  stories: eventsList,
  gallery: galleryPhotos,
  notices: SAMPLE_NOTICES,
  calendar: augustDays.flatMap(({ day, event }) => day && event ? [{
    id: 'august-2024-' + day,
    date: '2024-08-' + String(day).padStart(2, '0'),
    title: event,
  }] : []),
};
