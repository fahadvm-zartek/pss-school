import type { FC } from 'react';
import Navbar from '@/components/layout/navigation/navbar';
import { galleryPhotos } from '../constants/gallery-photos';
import GalleryGrid from '../components/gallery-grid';

import { useSchoolContent } from '@/services/use-school-content';

const GalleryPage: FC = () => {
  const content = useSchoolContent();
  const publishedPhotos = content?.gallery ?? [];
  const includedImages = new Set(galleryPhotos.map(({ image }) => image));
  const includedIds = new Set(galleryPhotos.map(({ id }) => id));
  const photos = [
    ...galleryPhotos,
    ...publishedPhotos.filter(({ id, image }) => !includedIds.has(id) && !includedImages.has(image)),
  ];

  return (
    <div className="bubbly-theme min-h-screen bg-school-ivory text-school-ink">
      <Navbar currentPage="/gallery/" />
      <main id="main-content" className="school-container py-12 sm:py-16">
        <h1 className="mb-8 font-editorial text-4xl sm:text-5xl">School Gallery</h1>
        <GalleryGrid photos={photos} />
      </main>
    </div>
  );
};

export default GalleryPage;
