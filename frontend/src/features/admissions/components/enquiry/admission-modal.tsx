import ModalFrame from '@/components/ui/overlays/modal-frame';
import type { ChangeEvent, FC, FormEvent } from 'react';
import { useEffect, useReducer, useRef, useState } from 'react';
import { X, MessageCircle, ArrowRight } from 'lucide-react';
import { schoolContact } from '@/constants/school-contact';
import { enquiryReducer, initialEnquiry } from './form/enquiry-form-reducer';
import { fieldIds, fieldOrder, mobileCountryCode, type EnquiryField } from './form/enquiry-form-types';
import { validateEnquiry } from './form/enquiry-form-validators';

const FieldError: FC<{ field: EnquiryField; message?: string }> = ({ field, message }) => (
  <p id={`${fieldIds[field]}-error`} aria-live="polite" className="text-sm text-red-700 not-empty:mt-2">
    {message}
  </p>
);

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdmissionModal: FC<AdmissionModalProps> = ({ isOpen, onClose }) => {
  const [{ values: formData, fieldStatus, submitted }, dispatch] = useReducer(enquiryReducer, initialEnquiry);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const whatsappTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (whatsappUrl) whatsappTitle.current?.focus(); }, [whatsappUrl]);

  if (!isOpen) return null;

  const errors = validateEnquiry(formData);
  const visibleError = (field: EnquiryField) =>
    submitted || fieldStatus[field] === 'blurred' ? errors[field] : undefined;

  const fieldProps = (field: EnquiryField) => ({
    id: fieldIds[field],
    value: formData[field],
    required: true,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      dispatch({ type: 'change', field, value: event.target.value }),
    onBlur: () => dispatch({ type: 'blur', field }),
    'aria-invalid': visibleError(field) ? true : undefined,
    'aria-describedby': visibleError(field) ? `${fieldIds[field]}-error` : undefined,
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: 'submit' });
    const firstInvalidField = fieldOrder.find((field) => errors[field]);
    if (firstInvalidField) {
      e.currentTarget.querySelector<HTMLElement>(`#${fieldIds[firstInvalidField]}`)?.focus();
      return;
    }
    const message = [
      '*Admission Enquiry | Panickaveetil Sir Sebastian Senior Secondary School*',
      '',
      'Dear Admissions Team,',
      '',
      'I would like to enquire about admission to Panickaveetil Sir Sebastian Senior Secondary School. Please find my details below.',
      '',
      `*Parent / Guardian Full Name:* ${formData.parentName.trim()}`,
      `*Mobile Contact:* ${mobileCountryCode} ${formData.phone}`,
      `*Grade of Admission:* ${formData.grade}`,
      `*Email Address:* ${formData.email.trim()}`,
      '',
      'Could you please let me know the next steps in the admission process?',
      '',
      'Thank you for your time.',
    ].join('\n');
    const url = `${schoolContact.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsappUrl(url);
  };

  const handleReset = () => {
    setWhatsappUrl('');
    dispatch({ type: 'reset' });
    onClose();
  };

  return (
    <ModalFrame onClose={whatsappUrl ? handleReset : onClose} titleId="admission-dialog-title" className="max-w-lg">
      {/* Close Button */}
        <button
          onClick={whatsappUrl ? handleReset : onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 z-10 w-10 h-10 bg-school-ivory hover:bg-slate-200 text-school-muted hover:text-school-ink flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="px-7 sm:px-10 pt-8 sm:pt-10 pb-8 sm:pb-10">
          {whatsappUrl ? (
            <div className="text-center py-4 space-y-5">
              <div className="rounded-full w-16 h-16 bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <MessageCircle className="w-9 h-9" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h4 id="admission-dialog-title" ref={whatsappTitle} tabIndex={-1} className="text-2xl font-editorial font-medium text-school-ink">
                  Send your enquiry in WhatsApp
                </h4>
                <p className="text-sm text-school-muted max-w-sm mx-auto leading-relaxed">
                  Review your prefilled message in WhatsApp and tap Send to share it with the admissions team.
                </p>
              </div>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block font-semibold text-school-navy underline underline-offset-4">
                Open WhatsApp
              </a>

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
                  Enter your details to prepare a WhatsApp message for our admissions team.
                </p>
              </div>

              <form noValidate onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                {/* Parent / Guardian Full Name */}
                <div>
                  <label htmlFor="admission-parent" className="block text-sm font-bold text-school-ink mb-2">
                    Parent / Guardian Full Name
                  </label>
                  <input
                    {...fieldProps('parentName')}
                    type="text"
                    placeholder="Enter parent or guardian name"
                    className="w-full px-5 py-3.5 text-sm sm:text-base bg-school-paper border border-school-muted focus:outline-none focus:border-school-navy focus:ring-0 transition-colors placeholder:text-school-muted aria-invalid:border-red-700 aria-invalid:focus:border-red-700"
                  />
                  <FieldError field="parentName" message={visibleError('parentName')} />
                </div>

                {/* Mobile Contact + Grade Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="admission-phone" className="block text-sm font-bold text-school-ink mb-2">
                      Mobile Contact
                    </label>
                    <div className="flex overflow-hidden border border-school-muted bg-school-paper focus-within:border-school-navy has-aria-invalid:border-red-700">
                      <span id="admission-phone-prefix" className="flex shrink-0 items-center border-r border-school-line bg-school-ivory px-3 text-sm text-school-navy">
                        {mobileCountryCode}
                      </span>
                      <input
                        {...fieldProps('phone')}
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        aria-describedby={visibleError('phone') ? 'admission-phone-prefix admission-phone-error' : 'admission-phone-prefix'}
                        onChange={(event) => {
                          const number = event.target.value.trimStart();
                          const localNumber = number.startsWith(mobileCountryCode) ? number.slice(mobileCountryCode.length) : number;
                          dispatch({ type: 'change', field: 'phone', value: localNumber.replace(/\D/g, '').slice(0, 10) });
                        }}
                        placeholder="10-digit number"
                        className="min-w-0 flex-1 px-3 py-3.5 text-sm focus:outline-none sm:text-base"
                      />
                    </div>
                    <FieldError field="phone" message={visibleError('phone')} />
                  </div>
                  <div>
                    <label htmlFor="admission-grade" className="block text-sm font-bold text-school-ink mb-2">
                      Grade of Admission
                    </label>
                    <select
                      {...fieldProps('grade')}
                      className="w-full px-5 py-3.5 text-sm sm:text-base bg-school-paper border border-school-muted focus:outline-none focus:border-school-navy focus:ring-0 transition-colors text-school-ink appearance-none cursor-pointer aria-invalid:border-red-700 aria-invalid:focus:border-red-700"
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
                    <FieldError field="grade" message={visibleError('grade')} />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="admission-email" className="block text-sm font-bold text-school-ink mb-2">
                    Email Address
                  </label>
                  <input
                    {...fieldProps('email')}
                    type="email"
                    placeholder="Enter email address"
                    className="w-full px-5 py-3.5 text-sm sm:text-base bg-school-paper border border-school-muted focus:outline-none focus:border-school-navy focus:ring-0 transition-colors placeholder:text-school-muted aria-invalid:border-red-700 aria-invalid:focus:border-red-700"
                  />
                  <FieldError field="email" message={visibleError('email')} />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-school-navy hover:bg-[#071a38] text-white text-sm sm:text-base font-bold tracking-wide transition-all duration-300 cursor-pointer group mt-1"
                >
                  <span>Continue to WhatsApp</span>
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
