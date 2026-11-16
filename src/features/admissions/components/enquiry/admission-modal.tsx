import ModalFrame from '@/components/ui/overlays/modal-frame';
import type { FC, FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdmissionModal: FC<AdmissionModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    grade: 'Kindergarten (LKG / UKG)',
    parentName: '',
    phone: '',
    email: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const successTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (submitted) successTitle.current?.focus(); }, [submitted]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomId = `PSS-24-${Math.floor(1000 + Math.random() * 9000)}`;
    setApplicationId(randomId);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      studentName: '',
      grade: 'Kindergarten (LKG / UKG)',
      parentName: '',
      phone: '',
      email: '',
    });
    onClose();
  };

  return (
    <ModalFrame onClose={onClose} titleId="admission-dialog-title" className="max-w-lg">
      {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 z-10 w-10 h-10 bg-school-ivory hover:bg-slate-200 text-school-muted hover:text-school-ink flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="px-7 sm:px-10 pt-8 sm:pt-10 pb-8 sm:pb-10">
          {submitted ? (
            /* ─── Success State ─── */
            <div className="text-center py-4 space-y-5">
              <div className="rounded-full w-16 h-16 bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-1.5">
                <div className="rounded-full inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Sparkles className="w-3.5 h-3.5 text-school-brass" />
                  Enquiry Successfully Received
                </div>
                <h4 id="admission-dialog-title" ref={successTitle} tabIndex={-1} className="text-2xl font-editorial font-medium text-school-ink">
                  Thank You, {formData.parentName || 'Parent'}!
                </h4>
                <p className="text-sm text-school-muted max-w-sm mx-auto leading-relaxed">
                  We have registered your admission inquiry. Our counselor will contact you within 24 working hours.
                </p>
              </div>

              <div className="rounded-school-card bg-school-ivory p-5 max-w-xs mx-auto text-left space-y-2.5 border border-school-line">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-school-muted font-medium">Reference</span>
                  <span className="font-mono font-bold text-school-navy">{applicationId}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-school-muted font-medium">Campus</span>
                  <span className="font-medium text-school-ink">0478 282 2610</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-2 px-8 py-3 bg-school-navy hover:bg-[#071a38] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            /* ─── Form State ─── */
            <>
              {/* Header */}
              <div className="mb-7 sm:mb-8 pr-10">
                <span className="text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-school-brass">
                  DIRECT ADMISSIONS DESK
                </span>
                <h3 id="admission-dialog-title" className="font-editorial font-medium text-2xl sm:text-[28px] text-school-ink leading-tight mt-1.5 tracking-tight">
                  Schedule a Campus Visit
                </h3>
                <p className="text-sm text-school-muted mt-1.5 leading-relaxed">
                  Leave your details and our admission counselor will contact you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                {/* Parent / Guardian Full Name */}
                <div>
                  <label htmlFor="admission-parent" className="block text-sm font-bold text-school-ink mb-2">
                    Parent / Guardian Full Name
                  </label>
                  <input
                    id="admission-parent"
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    placeholder="Enter parent or guardian name"
                    className="w-full px-5 py-3.5 text-sm sm:text-base bg-school-paper border border-school-muted focus:outline-none focus:border-school-navy focus:ring-0 transition-colors placeholder:text-school-muted"
                  />
                </div>

                {/* Mobile Contact + Grade Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="admission-phone" className="block text-sm font-bold text-school-ink mb-2">
                      Mobile Contact
                    </label>
                    <input
                      id="admission-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Enter contact number"
                      className="w-full px-5 py-3.5 text-sm sm:text-base bg-school-paper border border-school-muted focus:outline-none focus:border-school-navy focus:ring-0 transition-colors placeholder:text-school-muted"
                    />
                  </div>
                  <div>
                    <label htmlFor="admission-grade" className="block text-sm font-bold text-school-ink mb-2">
                      Grade of Admission
                    </label>
                    <select
                      id="admission-grade"
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full px-5 py-3.5 text-sm sm:text-base bg-school-paper border border-school-muted focus:outline-none focus:border-school-navy focus:ring-0 transition-colors text-school-ink appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 16px center',
                      }}
                    >
                      <option value="Kindergarten (LKG / UKG)">Kindergarten (LKG / UKG)</option>
                      <option value="Primary School (Grades 1 - 5)">Primary School (Grades 1 – 5)</option>
                      <option value="Middle School (Grades 6 - 8)">Middle School (Grades 6 – 8)</option>
                      <option value="Secondary (Grades 9 - 10)">Secondary (Grades 9 – 10)</option>
                      <option value="Sr. Secondary - Science">Sr. Secondary – Science</option>
                      <option value="Sr. Secondary - Commerce">Sr. Secondary – Commerce</option>
                    </select>
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="admission-email" className="block text-sm font-bold text-school-ink mb-2">
                    Email Address
                  </label>
                  <input
                    id="admission-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter email address"
                    className="w-full px-5 py-3.5 text-sm sm:text-base bg-school-paper border border-school-muted focus:outline-none focus:border-school-navy focus:ring-0 transition-colors placeholder:text-school-muted"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-school-navy hover:bg-[#071a38] text-white text-sm sm:text-base font-bold tracking-wide transition-all duration-300 cursor-pointer group mt-1"
                >
                  <span>Submit Application Enquiry</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </>
          )}
        </div>
    </ModalFrame>
  );
};

export default AdmissionModal;
