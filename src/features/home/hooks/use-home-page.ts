import { schoolContact } from '@/constants/school-contact';
import { navItems } from '@/components/layout/navigation/navigation-config';
import { useActiveSection } from '@/hooks/use-active-section';
import { resolveHomeSection } from '../utils/resolve-home-section';
import { useState } from 'react';

export const useHomePage = () => {
  const activeNav = useActiveSection(navItems);
  const [comingSoonModalOpen, setComingSoonModalOpen] = useState(false);
  const [comingSoonPageTitle, setComingSoonPageTitle] = useState('');
  const [admissionModalOpen, setAdmissionModalOpen] = useState(false);
  const [noticeboardModalOpen, setNoticeboardModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const handleNavigate = (page: string) => {
    const sectionId = resolveHomeSection(page);
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
      return;
    }

    if (page.toLowerCase() === 'instagram') {
      window.open(schoolContact.instagram, '_blank', 'noopener,noreferrer');
      return;
    }

    if (page.toLowerCase().includes('admission enquiry')) {
      setAdmissionModalOpen(true);
      return;
    }

    setComingSoonPageTitle(page);
    setComingSoonModalOpen(true);
  };

  const handleScrollToAbout = () => {
    handleNavigate('About Us');
  };

  return {
    activeNav,
    comingSoonModalOpen,
    setComingSoonModalOpen,
    comingSoonPageTitle,
    setComingSoonPageTitle,
    admissionModalOpen,
    setAdmissionModalOpen,
    noticeboardModalOpen,
    setNoticeboardModalOpen,
    searchModalOpen,
    setSearchModalOpen,
    handleNavigate,
    handleScrollToAbout
  };
};
