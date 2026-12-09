import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';
import AppLink from '@/components/ui/navigation/app-link';
import { galleryPhotos } from '../constants/gallery-photos';
import GalleryGrid from './gallery-grid';

const homepagePhotos = galleryPhotos.slice(-6);

const GallerySection: FC = () => (
  <section id="gallery-section" aria-labelledby="gallery-heading" className="bubbly-theme school-surface bg-school-sage py-16 text-school-ink sm:py-20">
    <div className="school-container">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div>
          <p className="school-eyebrow school-section-label mb-4 text-school-brass">Campus life in pictures</p>
          <h2 id="gallery-heading" className="font-editorial text-3xl sm:text-5xl">School Gallery</h2>
        </div>
        <AppLink href="/gallery/" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-school-ink px-4 py-3 text-sm font-bold text-white hover:bg-school-navy sm:px-6">
          Show more <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </AppLink>
      </div>
      <GalleryGrid photos={homepagePhotos} />
    </div>
  </section>
);

export default GallerySection;
