export const disclosureLink = {
  label: 'Mandatory Public Disclosure',
  href: '/mandatory-public-disclosure/',
};

export const pageLinks: { label: string; href: string; accessibleLabel?: string }[] = [
  { ...disclosureLink, label: 'Disclosure', accessibleLabel: disclosureLink.label },
];

export const navItems = [
  { label: 'Home', sectionId: 'home-section' },
  { label: 'About Us', sectionId: 'about-section' },
  { label: 'Academics', sectionId: 'academics-section' },
  { label: 'Admissions', sectionId: 'admissions-section' },
  { label: 'Campus Life', sectionId: 'campus-life-section' },
  { label: 'Events', sectionId: 'events-section' },
  { label: 'Contact', sectionId: 'contact-section' },
  { label: 'Gallery', sectionId: 'gallery-section' },
];

export const headerSectionLinks = navItems.filter(
  ({ label }) => label !== 'Admissions' && label !== 'Campus Life',
);

export const valuesList = [
  'EDUCATION',
  'DISCIPLINE',
  'VALUES',
  'CHARACTER',
  'EXCELLENCE',
];
