import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import AppLink from '@/components/ui/navigation/app-link';
import JournalCard from '../components/news-events/journal-card';
import JournalDetails from '../components/news-events/journal-details';
import { useSchoolContent } from '@/services/use-school-content';
import type { JournalStory } from '@/services/school-content-types';
import { eventsList } from '@/temp/events-data';

export default function EventsPage() {
  const content = useSchoolContent();
  const stories = content?.stories ?? eventsList;
  const [category, setCategory] = useState<string | null>(null);
  const [openStory, setOpenStory] = useState<JournalStory | null>(null);
  const categories = [...new Set(stories.map((story) => story.category))];
  const activeCategory = category && categories.includes(category) ? category : null;
  const [featured] = stories;
  const visibleStories = activeCategory
    ? stories.filter((story) => story.category === activeCategory)
    : stories.slice(1);

  return (
    <div className="bubbly-theme min-h-screen bg-school-ivory font-body text-school-ink">
      <header className="border-b border-school-line bg-school-paper">
        <div className="school-container py-5">
          <AppLink href="/#events-section" className="inline-flex items-center gap-2 text-sm font-bold hover:underline">
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to PSS Public School
          </AppLink>
        </div>
      </header>
      <main className="school-container py-12 sm:py-16">
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="school-eyebrow school-section-label mb-4 text-school-brass">The school journal</p>
          <h1 className="font-editorial text-5xl leading-none sm:text-7xl">All news &amp; events</h1>
          <p className="school-copy mt-5">Explore celebrations, student projects, and stories from school life.</p>
        </div>

        {categories.length > 1 && (
          <div role="group" aria-label="Filter events by category" className="mb-7 flex flex-wrap gap-2">
            {[null, ...categories].map((item) => (
              <button
                key={item === null ? 'all' : 'category-' + item}
                type="button"
                aria-pressed={activeCategory === item}
                onClick={() => setCategory(item)}
                className="min-h-11 rounded-full border border-school-line bg-school-paper px-4 text-sm font-semibold hover:border-school-navy aria-pressed:border-school-navy aria-pressed:bg-school-navy aria-pressed:text-white"
              >
                {item ?? 'All events'}
              </button>
            ))}
          </div>
        )}

        {!activeCategory && featured && (
          <article className="school-card mb-6 grid overflow-hidden bg-school-navy text-white md:grid-cols-2">
            <img src={featured.image} alt="" fetchPriority="high" width="800" height="500" className="aspect-[16/9] h-full w-full object-cover md:aspect-auto md:min-h-[20rem]" />
            <div className="flex min-w-0 flex-col items-start justify-center p-6 sm:p-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-school-gold">{featured.category} · {featured.date}</p>
              <h2 className="font-editorial text-3xl leading-tight sm:text-5xl">{featured.title}</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">{featured.description}</p>
              <button type="button" onClick={() => setOpenStory(featured)} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-school-navy hover:bg-school-ivory">
                Read story <ArrowUpRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </article>
        )}

        {visibleStories.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStories.map((story) => (
              <JournalCard key={story.id} event={story} onOpen={() => setOpenStory(story)} />
            ))}
          </div>
        )}
        {stories.length === 0 && <p>No journal stories have been published yet.</p>}
      </main>

      {openStory && (
        <JournalDetails view={{ ...openStory, body: openStory.body || openStory.description }} onClose={() => setOpenStory(null)} />
      )}
    </div>
  );
}
