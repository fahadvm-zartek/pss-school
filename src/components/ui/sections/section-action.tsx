import type { FC, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import AppLink from '@/components/ui/navigation/app-link';

interface SectionActionProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'link' | 'solid' | 'light';
  className?: string;
}

const SectionAction: FC<SectionActionProps> = ({ children, onClick, href, variant = 'link', className = '' }) => {
  const appearance = variant === 'solid' ? 'school-button' : variant === 'light' ? 'school-button-light' : 'school-link';
  const content = <>{children}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></>;
  const classes = appearance + ' ' + className;
  return href
    ? <AppLink href={href} onClick={onClick} className={classes}>{content}</AppLink>
    : <button type="button" onClick={onClick} className={classes}>{content}</button>;
};

export default SectionAction;
