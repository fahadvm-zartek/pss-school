import { useEffect, useState } from 'react';

interface SectionLink { label: string; sectionId: string }

export const useActiveSection = (sections: readonly SectionLink[]): string => {
  const [activeSection, setActiveSection] = useState(sections[0]?.label ?? '');

  useEffect(() => {
    let frame: number | null = null;
    const update = () => {
      frame = null;
      let current = sections[0]?.label ?? '';
      for (const section of sections) {
        const element = document.getElementById(section.sectionId);
        if (element && element.getBoundingClientRect().top <= 128) current = section.label;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections.at(-1)?.label ?? current;
      }
      setActiveSection(current);
    };
    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    const initialTarget = sections.find((section) => `#${section.sectionId}` === window.location.hash);
    if (initialTarget) document.getElementById(initialTarget.sectionId)?.scrollIntoView({ behavior: 'instant' });
    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [sections]);

  return activeSection;
};
