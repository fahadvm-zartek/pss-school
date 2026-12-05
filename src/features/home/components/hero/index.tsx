import { schoolAffiliation } from '@/constants/school-affiliation';
import type { FC } from 'react';
import { ArrowRight, GraduationCap, Award, BookOpen, Sparkles } from 'lucide-react';

interface HeroProps {
  onScrollToAbout: () => void;
  onOpenAdmission?: () => void;
}

const Hero: FC<HeroProps> = ({
  onScrollToAbout,
  onOpenAdmission,
}) => {
  return (
    <section id="home-section" className="relative w-full overflow-hidden bg-[#f4f7fb] flex min-h-svh flex-col pt-16 sm:pt-20">
      {/* Background Campus Photo & Overlay */}
      <div className="hero-backdrop absolute inset-0 z-0">
        <img
          src="/assets/images/hero-campus-courtyard.jpg"
          alt="Panickaveetil Sir Sebastian Senior Secondary School courtyard and playground"
          className="hero-photo w-full h-full object-cover object-center saturate-150"
          referrerPolicy="no-referrer"
        />
        {/* Soft white gradient overlay on left for typography readability */}
        <div className="hero-overlay-side absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 via-[45%] to-transparent sm:via-white/75 sm:via-[40%] sm:to-[70%] lg:via-[35%] lg:to-[65%] pointer-events-none" />
        <div className="hero-overlay-base absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Hero Content Area - Enhanced Spacing & Scale */}
      <div className="hero-content relative z-10 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8 pb-6 flex-1 flex flex-col justify-center [@media(max-height:500px)]:py-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Sizable Typography & Slogan */}
          <div className="hero-copy lg:col-span-8 space-y-4 sm:space-y-5 lg:space-y-6 max-w-3xl [@media(max-height:700px)]:space-y-3 [@media(max-height:500px)]:space-y-2">
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2">
              <span className="hero-eyebrow school-section-label text-xs sm:text-sm font-extrabold tracking-[0.24em] uppercase text-[#b45309]">
                A LEGACY OF LEARNING
              </span>
            </div>

            {/* Main Headline - Fluid scaling for all viewports */}
            <h1 className="font-serif font-black text-[clamp(1.625rem,5vw,2.25rem)] sm:text-5xl lg:text-6xl xl:text-7xl text-[#0f2b5c] leading-[1.05] tracking-tight drop-shadow-xs [@media(max-height:500px)]:text-2xl">
              PANICKAVEETIL<br />
              SIR SEBASTIAN
              <span className="mt-3 block font-sans text-xs sm:text-base lg:text-[17px] font-bold tracking-[0.2em] sm:tracking-[0.26em] text-slate-800">
                SENIOR SECONDARY SCHOOL
              </span>
            </h1>

            {/* Accent Line & Slogan */}
            <div className="hero-tagline pt-1 flex items-start gap-3 sm:gap-3.5 max-w-2xl">
              <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-[#d97706] rounded-full mt-1.5 sm:mt-2 shrink-0" />
              <p className="text-sm sm:text-lg lg:text-xl font-semibold text-slate-800 leading-snug">
                Nurturing young minds with knowledge, values and a vision for a better tomorrow.
              </p>
            </div>

            {/* Extended Educational Philosophy Paragraph */}
            <div className="hero-description pl-0 sm:pl-6 lg:pl-11 max-w-2xl pt-1 [@media(max-height:700px)]:hidden">
              <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed font-semibold">
                At Panickaveetil Sir Sebastian Senior Secondary School, we believe education is more than academic success. It is about nurturing curiosity, building character and empowering every child to discover their potential. Through a balanced blend of knowledge, values, creativity and real-world experiences, we prepare our students to face the future with confidence.
              </p>
            </div>

            {/* Interactive Call-To-Action Pathway Buttons */}
            <div className="hero-actions pl-0 sm:pl-6 lg:pl-11 pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 [@media(min-width:480px)_and_(max-height:500px)]:flex-row">
              <button
                onClick={onScrollToAbout}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 [@media(max-height:500px)]:px-3 [@media(max-height:500px)]:py-2 bg-[#0f2b5c] hover:bg-[#071a38] text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase rounded-xl shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
              >
                <span>Know More About PSS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>

              {onOpenAdmission && (
                <button
                  onClick={onOpenAdmission}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 [@media(max-height:500px)]:px-3 [@media(max-height:500px)]:py-2 bg-white hover:bg-blue-50/60 text-[#0f2b5c] border-2 border-blue-900/20 hover:border-blue-600 text-xs sm:text-sm font-extrabold tracking-wider uppercase rounded-xl shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
                >
                  <span>Admission Enquiry</span>
                </button>
              )}
            </div>

            {/* Mobile / Tablet Core Pillars Ribbon Strip (Navy & Gold Heraldic Ribbon) */}
            <div className="lg:hidden pl-0 sm:pl-6 pt-2 max-w-2xl [@media(max-height:880px)]:hidden">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061d3f] via-[#0d3b75] to-[#061d3f] p-3 sm:p-3.5 border-2 border-amber-400/50 shadow-[0_10px_28px_rgba(11,37,69,0.25)] select-none">
                <div className="flex items-center justify-between pb-1.5 border-b border-amber-400/25 mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#facc15] animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-300">
                      Core Pillars of PSS
                    </span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-bold text-blue-200/90 tracking-widest uppercase">
                    Affiliation: {schoolAffiliation.number}
                  </span>
                </div>
                
                {/* 5 Core Pillars in Gold-bordered Pills */}
                <div className="flex items-center justify-between gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                  {['EDUCATION', 'DISCIPLINE', 'VALUES', 'CHARACTER', 'EXCELLENCE'].map((val, idx) => (
                    <div key={val} className="flex items-center shrink-0">
                      <span className="text-[9px] xs:text-[10px] sm:text-[11px] font-extrabold tracking-wider text-white px-2 py-1 rounded-md bg-white/10 border border-amber-400/30 whitespace-nowrap shadow-xs">
                        {val}
                      </span>
                      {idx < 4 && <span className="mx-1 text-amber-400/70 text-[10px] font-bold">✦</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile / Tablet 4-Card Academic Accolade Grid (Visible on screens < 1024px) */}
            <div className="lg:hidden pl-0 sm:pl-6 pt-1 grid [@media(max-height:880px)]:hidden grid-cols-2 gap-2.5 sm:gap-3 max-w-2xl">
              <div className="bg-white/95 backdrop-blur-md p-3 sm:p-3.5 rounded-xl border border-slate-200/80 shadow-xs flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-50 text-[#0f2b5c] flex items-center justify-center font-bold shrink-0">
                  <GraduationCap className="w-4 h-4 text-[#0f2b5c]" />
                </div>
                <div className="min-w-0">
                  <span className="block font-serif font-black text-slate-900 text-xs sm:text-sm leading-tight truncate">CBSE Affiliation</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-blue-700 bg-blue-100/80 px-1.5 py-0.5 rounded uppercase tracking-wider block truncate w-fit">Senior Secondary</span>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur-md p-3 sm:p-3.5 rounded-xl border border-slate-200/80 shadow-xs flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold shrink-0">
                  <Award className="w-4 h-4 text-amber-600" />
                </div>
                <div className="min-w-0">
                  <span className="block font-black text-xs sm:text-sm text-[#0f2b5c] leading-tight truncate">40+ Years Legacy</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider block truncate">Since 1985</span>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur-md p-3 sm:p-3.5 rounded-xl border border-slate-200/80 shadow-xs flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-50 text-[#0f2b5c] flex items-center justify-center font-bold shrink-0">
                  <Sparkles className="w-4 h-4 text-[#0f2b5c]" />
                </div>
                <div className="min-w-0">
                  <span className="block font-serif font-black text-slate-900 text-xs sm:text-sm leading-tight truncate">100% Board Pass</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-blue-700 uppercase tracking-wider block truncate">Consistent Honors</span>
                </div>
              </div>

              <div className="bg-white/95 backdrop-blur-md p-3 sm:p-3.5 rounded-xl border border-slate-200/80 shadow-xs flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold shrink-0">
                  <BookOpen className="w-4 h-4 text-amber-600" />
                </div>
                <div className="min-w-0">
                  <span className="block font-black text-xs sm:text-sm text-[#0f2b5c] leading-tight truncate">Smart Campus</span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider block truncate">Labs &amp; Sports</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Accolade Cards Filling Space Alongside Hanging Banner */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-end space-y-4 pt-16 lg:pt-24 [@media(max-height:700px)]:pt-0 [@media(max-height:500px)]:hidden pr-24 xl:pr-32">
            <div className="bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-[0_12px_36px_rgba(11,37,69,0.12)] border border-slate-100 max-w-xs transition-transform hover:-translate-y-1 select-none">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0f2b5c] flex items-center justify-center font-bold">
                  <GraduationCap className="w-5 h-5 text-[#0f2b5c]" />
                </div>
                <div>
                  <span className="block font-serif font-black text-slate-900 text-base leading-tight">CBSE Affiliation</span>
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded-full uppercase tracking-wider">Senior Secondary Level</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Science, Commerce &amp; Humanities streams with modern smart labs and experienced faculty.
              </p>
            </div>

            <div className="bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-[0_10px_30px_rgba(11,37,69,0.1)] border border-slate-100 flex items-center gap-3.5 max-w-xs w-full transition-transform hover:-translate-y-1 select-none">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center font-bold shrink-0">
                <Award className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <span className="block font-black text-base text-[#0f2b5c] leading-tight">40+ Years of Legacy</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Nurturing Leaders Since 1985</span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;
