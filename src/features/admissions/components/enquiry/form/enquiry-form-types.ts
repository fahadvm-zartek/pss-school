export const mobileCountryCode = '+91';

export const fieldIds = {
  parentName: 'admission-parent',
  phone: 'admission-phone',
  grade: 'admission-grade',
  email: 'admission-email',
} as const;

export type EnquiryField = keyof typeof fieldIds;
export type EnquiryValues = Record<EnquiryField, string>;

export const fieldOrder: EnquiryField[] = ['parentName', 'phone', 'grade', 'email'];
