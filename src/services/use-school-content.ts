import { useEffect, useState } from 'react';
import type { Content } from './school-content-types';

export function useSchoolContent() {
  const [content, setContent] = useState<Content | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('/api/content', { signal: controller.signal });
        if (!response.ok || !response.headers.get('Content-Type')?.includes('application/json')) return;
        const data: Content = await response.json();
        if (!controller.signal.aborted) setContent(data);
      } catch (error) {
        if (!controller.signal.aborted) console.warn('Could not load published school content.', error);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  return content;
}
