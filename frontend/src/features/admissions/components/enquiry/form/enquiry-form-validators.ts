import type { EnquiryField, EnquiryValues } from './enquiry-form-types';

export const validateEnquiry = (values: EnquiryValues): Partial<Record<EnquiryField, string>> => {
  const errors: Partial<Record<EnquiryField, string>> = {};
  const phone = values.phone.trim();
  const email = values.email.trim();

  if (!values.parentName.trim()) errors.parentName = 'Enter the parent or guardian name.';

  if (!/^\d{10}$/.test(phone)) errors.phone = 'Enter a 10-digit mobile number.';

  if (!values.grade) errors.grade = 'Select the grade of admission.';

  if (!email) errors.email = 'Enter an email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';

  return errors;
};
