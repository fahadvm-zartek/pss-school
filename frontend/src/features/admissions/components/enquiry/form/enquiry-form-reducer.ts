import type { EnquiryField, EnquiryValues } from './enquiry-form-types';

interface EnquiryState {
  values: EnquiryValues;
  fieldStatus: Partial<Record<EnquiryField, 'edited' | 'blurred'>>;
  submitted: boolean;
}

type EnquiryAction =
  | { type: 'change'; field: EnquiryField; value: string }
  | { type: 'blur'; field: EnquiryField }
  | { type: 'submit' }
  | { type: 'reset' };

export const initialEnquiry: EnquiryState = {
  values: {
    parentName: '',
    phone: '',
    grade: 'Kindergarten (LKG / UKG)',
    email: '',
  },
  fieldStatus: {},
  submitted: false,
};

export const enquiryReducer = (state: EnquiryState, action: EnquiryAction): EnquiryState => {
  switch (action.type) {
    case 'change':
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
        fieldStatus: { ...state.fieldStatus, [action.field]: state.fieldStatus[action.field] ?? 'edited' },
      };
    case 'blur':
      if (state.fieldStatus[action.field] !== 'edited') return state;
      return { ...state, fieldStatus: { ...state.fieldStatus, [action.field]: 'blurred' } };
    case 'submit':
      return { ...state, submitted: true };
    case 'reset':
      return initialEnquiry;
  }
};
