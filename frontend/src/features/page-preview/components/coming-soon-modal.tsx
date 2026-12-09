import { schoolContact } from '@/constants/school-contact';
import ModalFrame from '@/components/ui/overlays/modal-frame';
import type { FC, FormEvent } from 'react';
import { useState } from 'react';
import { X, Clock, Bell, CheckCircle2, Phone, Mail, ArrowRight } from 'lucide-react';

interface ComingSoonModalProps {
  isOpen: boolean;
  pageTitle: string;
  onClose: () => void;
  onOpenAdmission?: () => void;
}

const ComingSoonModal: FC<ComingSoonModalProps> = ({
  isOpen,
  pageTitle,
  onClose,
  onOpenAdmission,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!isOpen) return null;

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 4000);
    }
  };

  return (
    <ModalFrame onClose={onClose} titleId="preview-dialog-title" className="max-w-lg">
      {/* Top Decorative Header */}
        <div className="bg-school-navy px-6 py-5 text-white flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl w-10 h-10 bg-school-paper/10 flex items-center justify-center p-1.5 border border-amber-400/30">
              <img 
                src="/assets/images/pss_logo.jpg" 
                alt="PSS Emblem" 
                className="w-full h-full object-contain filter brightness-110" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-school-gold">
                Panickaveetil Sir Sebastian Senior Secondary School
              </span>
              <h3 id="preview-dialog-title" className="text-lg font-editorial font-medium text-white leading-tight">
                {pageTitle || 'Page Under Development'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 bg-school-paper/10 hover:bg-school-paper/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="rounded-2xl w-14 h-14 bg-school-ivory text-school-navy border border-school-line flex items-center justify-center">
              <Clock className="w-7 h-7 text-school-navy" />
            </div>

            <div className="rounded-full inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-amber-50 text-school-brass border border-amber-200">
              <span className="w-1.5 h-1.5 bg-amber-500"></span>
              Coming Soon
            </div>

            <h4 className="text-xl md:text-2xl font-editorial font-medium text-school-ink">
              More from PSS, coming soon.
            </h4>
            <p className="text-sm text-school-muted max-w-sm leading-relaxed">
              The <span className="font-semibold text-school-navy">{pageTitle}</span> section is currently being updated for the 2024–2025 academic session. Please check back soon or connect with our administrative office.
            </p>
          </div>

          {/* Quick Notification Box */}
          <div className="rounded-school-card bg-school-ivory border border-school-line p-4">
            {subscribed ? (
              <div className="flex items-center justify-center gap-2 text-school-navy text-sm font-medium py-1">
                <CheckCircle2 className="w-5 h-5 text-school-navy shrink-0" />
                <span>Thank you! We will notify you once this page goes live.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <label htmlFor="preview-email" className="block text-xs font-semibold text-school-ink flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-school-brass" />
                  Get notified when {pageTitle} launches:
                </label>
                <div className="flex gap-2">
                  <input
                    id="preview-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="min-w-0 flex-1 px-3.5 py-2 text-sm bg-school-paper border border-school-line focus:outline-none focus:ring-2 focus:ring-[#0f2b5c] focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold text-white bg-school-navy hover:bg-[#071a38] transition-colors shrink-0"
                  >
                    Notify Me
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Urgent Inquiries Helpdesk */}
          <div className="pt-2 border-t border-school-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-school-muted">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a 
                href="tel:04782822610" 
                className="inline-flex items-center gap-1.5 text-school-ink hover:text-school-navy transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-school-navy" />
                <span>0478 282 2610</span>
              </a>
              <a 
                href={'mailto:' + schoolContact.email}
                className="inline-flex items-center gap-1.5 text-school-ink hover:text-school-navy transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-school-navy" />
                <span>{schoolContact.email}</span>
              </a>
            </div>

            {onOpenAdmission && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAdmission();
                }}
                className="inline-flex items-center gap-1 font-semibold text-school-navy hover:text-[#071a38] transition-colors"
              >
                Admission Enquiry
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Back button */}
          <div className="text-center pt-1">
            <button
              onClick={onClose}
              className="w-full py-2.5 px-4 bg-school-ivory hover:bg-slate-200 text-school-ink font-semibold text-sm transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
    </ModalFrame>
  );
};

export default ComingSoonModal;
