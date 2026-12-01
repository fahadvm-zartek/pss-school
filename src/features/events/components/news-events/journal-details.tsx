import { X } from 'lucide-react';
import ModalFrame from '@/components/ui/overlays/modal-frame';

interface DetailsProps {
  view: { title: string; body?: string; date?: string; image?: string };
  onClose: () => void;
}

export default function JournalDetails({ view, onClose }: DetailsProps) {
  return (
    <ModalFrame titleId="journal-details-title" onClose={onClose} className="max-w-2xl">
      <div className="p-6 sm:p-9">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 id="journal-details-title" className="font-editorial text-3xl">{view.title}</h2>
          <button type="button" onClick={onClose} aria-label="Close journal details" className="grid size-10 shrink-0 place-items-center bg-school-ivory hover:bg-school-line">
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        {view.date && <p className="mb-4 text-sm text-school-muted">{view.date}</p>}
        {view.image && <img src={view.image} alt="" className="mb-5 aspect-video w-full rounded-lg object-cover" />}
        {view.body && <p className="whitespace-pre-wrap text-school-muted">{view.body}</p>}
      </div>
    </ModalFrame>
  );
}
