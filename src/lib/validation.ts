import { quoteForm } from '../data/site';

export type EnquiryValues = {
  name: string;
  phone: string;
  structure: string;
  area: string;
  message: string;
};

export type EnquiryField = keyof EnquiryValues;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/** Field order, used to focus the first invalid field. */
export const fieldOrder: EnquiryField[] = ['name', 'phone', 'structure', 'area', 'message'];

export const emptyEnquiry: EnquiryValues = {
  name: '',
  phone: '',
  structure: '',
  area: '',
  message: '',
};

export const countDigits = (value: string) => value.replace(/\D/g, '').length;

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const e = quoteForm.errors;
  const errors: EnquiryErrors = {};

  if (!values.name.trim()) errors.name = e.nameRequired;

  if (!values.phone.trim()) errors.phone = e.phoneRequired;
  else if (countDigits(values.phone) < 10) errors.phone = e.phoneShort;

  const area = values.area.trim();
  if (area) {
    const n = Number(area.replace(/,/g, ''));
    if (!Number.isFinite(n) || n <= 0) errors.area = e.areaInvalid;
  }

  return errors;
}
