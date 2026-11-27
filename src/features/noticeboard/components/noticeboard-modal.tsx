import { schoolAffiliation } from '@/constants/school-affiliation';
import ModalFrame from '@/components/ui/overlays/modal-frame';
import { SAMPLE_NOTICES } from '@/temp/notices-data';
import type { FC } from 'react';
import { useState } from 'react';
import { X, Bell, FileText, Calendar, Download, Sparkles, Filter } from 'lucide-react';

interface NoticeboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNotice?: (title: string) => void;
}

const NoticeboardModal: FC<NoticeboardModalProps> = ({
  isOpen,
  onClose,
  onSelectNotice,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = ['All', 'Academic', 'Event', 'Admission', 'General'];

  const filteredNotices = selectedCategory === 'All'
    ? SAMPLE_NOTICES
    : SAMPLE_NOTICES.filter((n) => n.category === selectedCategory);

  const handleDownload = (title: string) => {
    setDownloadSuccess(title);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  return (
    <ModalFrame onClose={onClose} titleId="noticeboard-dialog-title" className="max-w-2xl">
      {/* Header */}
        <div className="bg-school-navy px-4 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="rounded-2xl w-9 h-9 sm:w-10 sm:h-10 bg-school-paper/10 flex items-center justify-center p-1 sm:p-1.5 border border-amber-400/30 shrink-0">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-school-gold" />
            </div>
            <div>
              <span className="text-[9px] sm:text-[10px] tracking-widest uppercase font-semibold text-school-gold block">
                Official Circulars & Bulletin
              </span>
              <h3 id="noticeboard-dialog-title" className="text-base sm:text-xl font-editorial font-medium text-white leading-tight">
                PSS Live Updates & Notices
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 bg-school-paper/10 hover:bg-school-paper/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Bar */}
        <div className="px-6 py-3 bg-school-ivory border-b border-school-line flex items-center justify-between gap-2 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-school-muted" />
            <span className="text-xs font-semibold text-school-muted uppercase tracking-wider">Filter:</span>
          </div>
          <div className="flex items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-school-navy text-white '
                    : 'bg-school-paper text-school-muted hover:bg-slate-200/60 border border-school-line'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Notices list */}
        <div className="p-6 overflow-y-auto space-y-3.5 flex-1">
          {downloadSuccess && (
            <div className="rounded-2xl p-3 bg-school-ivory border border-school-line text-school-navy text-xs font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-school-navy shrink-0" />
              <span>Simulated download started for circular: &quot;{downloadSuccess}&quot;</span>
            </div>
          )}

          {filteredNotices.map((notice) => (
            <div
              key={notice.id}
              className="rounded-school-card p-4 border border-school-line hover:border-school-line hover:bg-school-ivory transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                    notice.category === 'Academic' ? 'bg-school-ivory text-school-navy border border-school-line' :
                    notice.category === 'Event' ? 'bg-amber-50 text-school-brass border border-amber-200' :
                    notice.category === 'Admission' ? 'bg-school-ivory text-school-navy border border-school-line' :
                    'bg-school-ivory text-school-muted border border-school-line'
                  }`}>
                    {notice.category}
                  </span>

                  <span className="text-xs text-school-muted flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {notice.date}
                  </span>

                  {notice.isNew && (
                    <span className="text-[10px] font-semibold text-school-gold bg-school-navy border border-amber-300 px-1.5 py-0.5 rounded-full uppercase">
                      NEW
                    </span>
                  )}
                </div>

                <h4 
                  tabIndex={0}
                  role="button"
                  onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelectNotice?.(notice.title); } }}
                  onClick={() => onSelectNotice && onSelectNotice(notice.title)}
                  className="text-sm font-semibold text-school-ink group-hover:text-school-navy cursor-pointer transition-colors leading-snug"
                >
                  {notice.title}
                </h4>
              </div>

              <div className="flex items-center gap-2 shrink-0 sm:self-center">
                <button
                  type="button"
                  onClick={() => handleDownload(notice.title)}
                  title="Download circular PDF"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-school-navy bg-school-ivory hover:bg-school-ivory border border-school-line transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Circular PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-school-ivory border-t border-school-line flex items-center justify-between text-xs text-school-muted shrink-0">
          <span>Panickaveettil Sir Sebastian Public School • CBSE Affiliation No. {schoolAffiliation.number}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-school-ink font-medium transition-colors"
          >
            Close
          </button>
        </div>
    </ModalFrame>
  );
};

export default NoticeboardModal;
