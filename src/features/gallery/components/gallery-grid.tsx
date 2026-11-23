import type { FC } from 'react';
import type { GalleryPhoto } from '../constants/gallery-photos';

interface GalleryGridProps {
  photos: readonly GalleryPhoto[];
}

const GalleryGrid: FC<GalleryGridProps> = ({ photos }) => (
  <div className="grid grid-cols-2 gap-3 sm:auto-rows-[clamp(8rem,15vw,13rem)] sm:grid-cols-[repeat(15,minmax(0,1fr))] sm:gap-4">
    {photos.map(({ image, title }, index) => (
      <figure key={image} className={`relative isolate overflow-hidden rounded-xl bg-school-ink ${index === 0
        ? 'col-span-2 aspect-[3/2] sm:col-span-9 sm:row-span-2 sm:aspect-auto'
        : `aspect-[4/3] sm:aspect-auto ${index < 3 ? 'sm:col-span-6' : 'sm:col-span-5'}`}`}>
        <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-xs font-semibold text-white sm:px-4 sm:pb-4 sm:text-sm">
          {title}
        </figcaption>
      </figure>
    ))}
  </div>
);

export default GalleryGrid;
