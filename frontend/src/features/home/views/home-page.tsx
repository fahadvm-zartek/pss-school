/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type FC } from 'react';
import { useSchoolContent } from '@/services/use-school-content';
import { eventsList } from '@/temp/events-data';
import JournalDetails from '@/features/events/components/news-events/journal-details';
import AcademicsSection from '@/features/academics/components/academics-section';
import AdmissionsSection from '@/features/admissions/components/admissions-section';
import CampusLifeSection from '@/features/campus-life/components/campus-life-section';
import ContactSection from '@/features/contact/components/contact-section';
import GallerySection from '@/features/gallery/components/gallery-section';
import AboutSection from '@/features/home/components/about-section';
import Hero from '@/features/home/components/hero';
import PrincipalMessageSection from '@/features/home/components/principal-message-section';
import NewsEventsSection from '@/features/events/components/news-events';
import AdmissionModal from '@/features/admissions/components/enquiry/admission-modal';
import NoticeboardModal from '@/features/noticeboard/components/noticeboard-modal';
import SearchModal from '@/features/search/components/search-modal';
import ComingSoonModal from '@/features/page-preview/components/coming-soon-modal';
import Navbar from '@/components/layout/navigation/navbar';
import Footer from '@/components/layout/footer/footer';
import { useHomePage } from '../hooks/use-home-page';

const HomePage: FC = () => {
  const content = useSchoolContent();
  const stories = content?.stories ?? eventsList;
  const [journalView, setJournalView] = useState<{ title: string; date?: string; body?: string; image?: string } | null>(null);
  const {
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
  } = useHomePage();

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800 font-sans selection:bg-[#0f2b5c] selection:text-white relative">
      {/* Top Navigation */}
      <Navbar
        activeNav={activeNav}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <Hero
          onScrollToAbout={handleScrollToAbout}
          onOpenAdmission={() => setAdmissionModalOpen(true)}
        />

        {/* About Section */}
        <AboutSection
          onKnowMore={() => handleNavigate('Our Institution')}
        />

        <AcademicsSection />

        {/* Principal's Message Section */}
        <PrincipalMessageSection
          onExploreSchool={() => handleNavigate('About Our School & History')}
        />
        <AdmissionsSection onOpenEnquiry={() => setAdmissionModalOpen(true)} />
        <CampusLifeSection />

        {/* News & Events Section */}
        <NewsEventsSection
          stories={stories}
          calendar={content?.calendar}
          onOpenEvent={(story) => setJournalView({ ...story, body: story.body || story.description })}
          onOpenLiveUpdates={() => setNoticeboardModalOpen(true)}
          onOpenAdmission={() => setAdmissionModalOpen(true)}
        />

        <ContactSection />
        <GallerySection />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals & Overlays */}
      <ComingSoonModal
        isOpen={comingSoonModalOpen}
        pageTitle={comingSoonPageTitle}
        onClose={() => setComingSoonModalOpen(false)}
        onOpenAdmission={() => setAdmissionModalOpen(true)}
      />

      <AdmissionModal
        isOpen={admissionModalOpen}
        onClose={() => setAdmissionModalOpen(false)}
      />

      <NoticeboardModal
        isOpen={noticeboardModalOpen}
        onClose={() => setNoticeboardModalOpen(false)}
        notices={content?.notices}
        onSelectNotice={(notice) => {
          setNoticeboardModalOpen(false);
          setJournalView(notice);
        }}
      />

      {journalView && (
        <JournalDetails view={journalView} onClose={() => setJournalView(null)} />
      )}

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectResult={(title) => {
          setComingSoonPageTitle(title);
          setComingSoonModalOpen(true);
        }}
      />
    </div>
  );
};

export default HomePage;
