import { useEffect, useId, useRef, useState, useSyncExternalStore, type FC } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../constants/gallery-photos';

interface GalleryGridProps {
  photos: readonly GalleryPhoto[];
}

const mobileQuery = '(width < 640px)';
const isMobileViewport = () => window.matchMedia(mobileQuery).matches;
const subscribeToViewport = (onChange: () => void) => {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

const GalleryGrid: FC<GalleryGridProps> = ({ photos: allPhotos }) => {
  const isMobile = useSyncExternalStore(subscribeToViewport, isMobileViewport, () => false);
  const photos = isMobile ? allPhotos.slice(0, 5) : allPhotos;
  const [requestedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedIndex = requestedIndex === null ? null : Math.min(requestedIndex, photos.length - 1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const selectedPhoto = selectedIndex === null ? null : photos[selectedIndex];
  const isOpen = Boolean(selectedPhoto);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, [isOpen]);

  const movePhoto = (direction: number) => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + direction + photos.length) % photos.length);
  };

  const closeViewer = () => setSelectedIndex(null);
  const controlClass = 'absolute grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 bg-school-ink text-white hover:bg-school-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:size-12';

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:auto-rows-[clamp(8rem,15vw,13rem)] sm:grid-cols-[repeat(15,minmax(0,1fr))] sm:gap-4">
        {photos.map(({ image, title }, index) => (
          <figure key={image} className={`gallery-photo relative isolate overflow-hidden rounded-xl bg-school-ink ${index === 0
            ? 'col-span-2 aspect-[3/2] sm:col-span-9 sm:row-span-2 sm:aspect-auto'
            : `aspect-[4/3] sm:aspect-auto ${index < 3 ? 'sm:col-span-6' : 'sm:col-span-5'}`}`}>
            <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-xs font-semibold text-white sm:px-4 sm:pb-4 sm:text-sm">
              {title}
            </figcaption>
            <button type="button" aria-label={`View photo: ${title}`} aria-haspopup="dialog" onClick={() => setSelectedIndex(index)} className="absolute inset-0 w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white" />
          </figure>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onCancel={(event) => { event.preventDefault(); closeViewer(); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeViewer(); }}
        onKeyDown={(event) => {
          if (photos.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
          event.preventDefault();
          movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#0b1623] px-4 pb-20 pt-16 text-white open:grid open:grid-rows-[minmax(0,1fr)_auto] open:gap-4 sm:px-20 sm:pb-6 sm:pt-6"
      >
        {selectedPhoto && selectedIndex !== null && (
          <>
            <button type="button" aria-label="Close photo viewer" onClick={closeViewer} className={`${controlClass} right-4 top-4 sm:right-6 sm:top-6`}>
              <X aria-hidden="true" className="size-5" />
            </button>
            <img src={selectedPhoto.image} alt={selectedPhoto.title} className="max-h-full max-w-full place-self-center rounded-md" />
            <div className="justify-self-center text-center">
              <h2 id={titleId} aria-live="polite" className="text-base font-semibold sm:text-xl">{selectedPhoto.title}</h2>
              <p className="mt-1 text-sm tabular-nums text-amber-200">{selectedIndex + 1} / {photos.length}</p>
            </div>
            {photos.length > 1 && (
              <>
                <button type="button" aria-label="Previous photo" onClick={() => movePhoto(-1)} className={`${controlClass} bottom-4 left-4 sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2`}>
                  <ChevronLeft aria-hidden="true" className="size-6" />
                </button>
                <button type="button" aria-label="Next photo" onClick={() => movePhoto(1)} className={`${controlClass} bottom-4 right-4 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2`}>
                  <ChevronRight aria-hidden="true" className="size-6" />
                </button>
              </>
            )}
          </>
        )}
      </dialog>
    </>
  );
};

export default GalleryGrid;
