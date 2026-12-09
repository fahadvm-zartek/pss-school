import { useState, type FC } from 'react';
import { ArrowUpRight, GraduationCap, Quote, UserRound } from 'lucide-react';
import AnimatedSection from '@/components/animations/animated-section';
import SectionAction from '@/components/ui/sections/section-action';
import principalPortrait from '@/assets/images/image.png';

interface PrincipalMessageSectionProps { onExploreSchool?: () => void }

const PrincipalMessageSection: FC<PrincipalMessageSectionProps> = ({ onExploreSchool }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="principal-message" aria-labelledby="principal-heading" className="bubbly-theme school-surface bg-white pb-12 pt-8 font-body text-school-ink sm:pb-16 sm:pt-10">
      <AnimatedSection className="school-container">
        <h2 id="principal-heading" className="school-eyebrow school-section-label mb-7 text-school-brass">From the principal's desk</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
            <figure className="mx-auto w-full max-w-lg overflow-hidden rounded-xl shadow-school-card md:self-center">
              <img src={principalPortrait} alt="Mrs. Diana Jacob, Principal of Panickaveetil Sir Sebastian Senior Secondary School" loading="lazy" width="826" height="615" className="block h-auto w-full" />
            </figure>
            <div className="flex flex-col items-start justify-center py-1">
              <span className="school-eyebrow mb-4 rounded-full bg-school-brass/10 px-3 py-2 text-school-brass">A message to our community</span>
              <h3 className="max-w-lg font-editorial text-4xl font-normal leading-tight tracking-tight text-school-navy lg:text-5xl">Growing together,<br />with purpose.</h3>
              <blockquote className="school-copy mb-6 mt-5 flex max-w-lg items-start gap-3 rounded-r-2xl border-l-2 border-school-gold bg-school-ivory/65 px-4 py-4 sm:gap-4 sm:px-5">
                <Quote className="mt-1 size-5 shrink-0 text-school-brass" aria-hidden="true" />
                <p>“Education is a three way dynamic, involving the students, their families and the school working in unison.”</p>
              </blockquote>
              <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-school-muted">
                <p className="inline-flex items-center gap-2"><UserRound className="h-3.5 w-3.5" aria-hidden="true" />Mrs. Diana Jacob</p>
                <p className="inline-flex items-center gap-2"><GraduationCap className="h-4 w-4" aria-hidden="true" />Principal, Panickaveetil Sir Sebastian Senior Secondary School</p>
              </div>
              <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="principal-full-message" className="school-button">
                {expanded ? 'Close full message' : 'Read full message'}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div id="principal-full-message" hidden={!expanded} className="mt-8 border-t border-school-line pt-8 sm:mt-10 sm:pt-10">
            <div className="mx-auto max-w-4xl space-y-4 text-base leading-relaxed text-school-muted md:text-lg">
              <p className="font-editorial text-2xl text-school-ink">Dear Parents and Students,</p>
              <p>We aim, as a school, to develop all aspects of the individual student and to provide an education that is relevant to his/her needs and which will prepare him/her for life and living in the modern world.</p>
              <p>As part of this, we help our students to attain the highest academic standards, each to the level of their ability.</p>
              <p>Our students are encouraged to participate to the fullest possible extent in the social, physical and cultural activities of the school, so that on completion of their formal education they may emerge as self disciplined, responsible and well adjusted citizens, capable of playing an active and positive role in modern society.</p>
              <p>Parents are encouraged to maintain close contact with the school. There is a need to work closely so that home/school can have a shared sense of purpose and mutual respect with the sharing of information, responsibility and skills.</p>
              <p>Education is a three way dynamics, involving the students, their families and the school working in unison.</p>
              <p>I invite you to explore our website and discover the wealth of experience we offer.</p>
              <p className="font-editorial text-2xl text-school-ink">With best wishes,<br />Diana Jacob</p>
            </div>
          </div>
        {onExploreSchool && <div className="mt-6 flex justify-end"><SectionAction onClick={onExploreSchool}>Explore PSS Campus</SectionAction></div>}
      </AnimatedSection>
    </section>
  );
};

export default PrincipalMessageSection;
