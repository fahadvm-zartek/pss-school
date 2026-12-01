import type { FC } from 'react';
import { ArrowLeft } from 'lucide-react';
import AppLink from '@/components/ui/navigation/app-link';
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
      <header className="border-b border-school-line bg-school-paper">
        <div className="school-container py-5">
          <AppLink href="/#gallery-section" className="inline-flex items-center gap-2 text-sm font-bold hover:underline">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to PSS Public School
          </AppLink>
        </div>
      </header>
      <main className="school-container py-12 sm:py-16">
        <h1 className="mb-8 font-editorial text-4xl sm:text-5xl">School Gallery</h1>
        <GalleryGrid photos={photos} />
      </main>
    </div>
  );
};

export default GalleryPage;
