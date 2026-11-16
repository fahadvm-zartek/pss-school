/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { FC } from 'react';
import AcademicsSection from '@/features/academics/components/academics-section';
import AdmissionsSection from '@/features/admissions/components/admissions-section';
import CampusLifeSection from '@/features/campus-life/components/campus-life-section';
import ContactSection from '@/features/contact/components/contact-section';
import AboutSection from '@/features/home/components/about-section';
import Hero from '@/features/home/components/hero';
import InstitutionSection from '@/features/home/components/institution';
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
    handleOpenEvent,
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
          onExploreFeature={(feature) => handleNavigate(feature)}
          onScrollToAbout={handleScrollToAbout}
          onOpenAdmission={() => setAdmissionModalOpen(true)}
        />

        {/* About Section */}
        <AboutSection
          onKnowMore={() => handleNavigate('Our Institution')}
        />

        {/* Institution Section (Building + Stats) */}
        <InstitutionSection
          onViewCertifications={() => handleNavigate('CBSE Certifications & Registration')}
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
          onOpenEvent={handleOpenEvent}
          onViewAllEvents={() => handleNavigate('School Events Calendar 2024-25')}
          onOpenLiveUpdates={() => setNoticeboardModalOpen(true)}
          onOpenAdmission={() => setAdmissionModalOpen(true)}
        />

        <ContactSection />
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
        onSelectNotice={(title) => {
          setNoticeboardModalOpen(false);
          setComingSoonPageTitle(`Circular: ${title}`);
          setComingSoonModalOpen(true);
        }}
      />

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
