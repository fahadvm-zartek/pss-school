import { schoolAffiliation } from '@/constants/school-affiliation';
import type { FC } from 'react';
import AppLink from '@/components/ui/navigation/app-link';
import { schoolContact } from '@/constants/school-contact';
import { quickLinks, resourceLinks } from './footer-config';
import { disclosureLink } from '../navigation/navigation-config';

interface FooterProps { onNavigate: (page: string) => void }

const Footer: FC<FooterProps> = ({ onNavigate }) => (
  <footer className="bubbly-theme rounded-t-school-panel bg-school-ink py-12 font-body text-white sm:py-16">
    <div className="school-container">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <AppLink href="#home-section" className="inline-flex max-w-full items-center gap-4">
            <img src="/assets/images/pss_logo.jpg" alt="PSS school crest" width="56" height="56" className="h-14 w-14 shrink-0 rounded-2xl bg-white p-1 object-contain" loading="lazy" />
            <span className="min-w-0 font-editorial text-2xl sm:text-3xl">Panickaveetil Sir Sebastian Senior Secondary School</span>
          </AppLink>
          <p className="mb-5 mt-5 max-w-sm text-base leading-relaxed text-white/70">Nurturing young minds with knowledge, values and a vision for a better tomorrow.</p>
          <address className="max-w-xs text-sm not-italic leading-relaxed text-white/60">{schoolContact.address}</address>
          <p className="mt-3 text-sm text-white/60">CBSE Affiliation No. {schoolAffiliation.number}<br />School Code {schoolAffiliation.schoolCode}</p>
          <div className="mt-6 flex gap-5 text-xs text-white/75">
            <AppLink href={schoolContact.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</AppLink>
            <AppLink href={schoolContact.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</AppLink>
            <button type="button" onClick={() => onNavigate('YouTube Channel')} className="hover:underline">YouTube</button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 lg:col-span-4">
          <div><h2 className="school-eyebrow mb-5 text-school-gold">Discover</h2><ul className="space-y-3">{quickLinks.map((link) => <li key={link}><button type="button" onClick={() => onNavigate(link)} className="text-sm text-white/75 hover:text-white hover:underline">{link}</button></li>)}</ul></div>
          <div><h2 className="school-eyebrow mb-5 text-school-gold">Useful links</h2><ul className="space-y-3">{resourceLinks.map((link) => (
            <li key={link}>
              {link === 'Gallery' ? (
                <AppLink href="/gallery/" className="text-sm text-white/75 hover:text-white hover:underline">{link}</AppLink>
              ) : (
                <button type="button" onClick={() => onNavigate(link)} className="text-sm text-white/75 hover:text-white hover:underline">{link}</button>
              )}
            </li>
          ))}
            <li><AppLink href={disclosureLink.href} className="text-sm text-white/75 hover:text-white hover:underline">{disclosureLink.label}</AppLink></li>
          </ul></div>
        </div>
        <div className="lg:col-span-3">
          <h2 className="school-eyebrow mb-5 text-school-gold">The school office</h2>
          <AppLink href={schoolContact.phoneHref} className="block font-editorial text-2xl">{schoolContact.phone}</AppLink>
          <AppLink href={'mailto:' + schoolContact.email} className="mt-3 inline-block break-all text-sm text-white/75 underline decoration-white/30 underline-offset-4">{schoolContact.email}</AppLink>
          <p className="mt-7 max-w-xs text-xs leading-relaxed text-white/50">Panickaveetil Sir Sebastian Senior Secondary School<br />Vayalar · Cherthala · Kerala</p>
        </div>
      </div>
      <div className="mt-12 flex flex-col justify-between gap-5 border-t border-white/20 pt-6 text-xs text-white/60 sm:flex-row">
        <p>© 2024 Panickaveetil Sir Sebastian Senior Secondary School. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((link) => <button key={link} type="button" onClick={() => onNavigate(link)} className="hover:text-white hover:underline">{link}</button>)}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
