import ModalFrame from '@/components/ui/overlays/modal-frame';
import { QUICK_ITEMS } from '@/temp/search-data';
import type { FC } from 'react';
import { useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (title: string) => void;
}

const SearchModal: FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filtered = QUICK_ITEMS.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ModalFrame onClose={onClose} titleId="search-dialog-title" className="max-w-2xl">
      <h2 id="search-dialog-title" className="sr-only">Search Panickaveetil Sir Sebastian Senior Secondary School</h2>
      {/* Search Input Bar */}
        <div className="p-4 md:p-6 border-b border-school-line flex items-center gap-3">
          <Search className="w-5 h-5 text-school-navy shrink-0" />
          <input
            type="text"
            aria-label="Search programs, events, and admission information"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, events, circulars, admission details..."
            className="w-full text-base md:text-lg bg-transparent border-none focus:outline-none placeholder-slate-400 text-school-ink"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-school-muted hover:text-school-muted px-2 py-1 rounded bg-school-ivory"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close search"
            className="w-10 h-10 bg-school-ivory hover:bg-slate-200 text-school-muted flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="p-4 md:p-6 max-h-[60vh] overflow-y-auto space-y-3">
          <div className="text-xs font-semibold text-school-muted uppercase tracking-wider px-1">
            {query ? `Search results for "${query}"` : 'Popular Quick Links'}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-8 text-school-muted text-sm">
              No direct matches found for &quot;{query}&quot;. Try searching for &quot;Admissions&quot;, &quot;Events&quot;, or &quot;Science&quot;.
            </div>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onClose(); onSelectResult(item.title); } }}
                  onClick={() => {
                    onClose();
                    onSelectResult(item.title);
                  }}
                  className="p-3.5 border border-school-line hover:border-school-line hover:bg-school-ivory transition-all cursor-pointer flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl w-9 h-9 bg-school-ivory text-school-navy flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-school-navy bg-school-ivory px-2 py-0.5 rounded-full">
                          {item.category}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-school-ink group-hover:text-school-navy transition-colors mt-0.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-school-muted line-clamp-1 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-school-navy group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              );
            })
          )}
        </div>

        {/* Search Modal Footer */}
        <div className="px-6 py-3 bg-school-ivory border-t border-school-line flex items-center justify-between text-[11px] text-school-muted">
          <span>Press ESC or click outside to dismiss</span>
          <span>Panickaveetil Sir Sebastian Senior Secondary School</span>
        </div>
    </ModalFrame>
  );
};

export default SearchModal;
