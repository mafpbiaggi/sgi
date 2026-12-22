import type { Value } from '@/types/value';

export const emptyVisitorForm = {
  visit_date: '',
  name: '',
  age: '',
  phone: '',
  email: '',
  attends_church: '',
  prayer_request: '',
  referral_source: '',
  referral_source_social_media: '',
  referral_source_other: '',
};

export type VisitorFormData = typeof emptyVisitorForm;
export type Visitor = { id: number } & { [K in keyof VisitorFormData]: Value };

export function visitorToForm(visitor: Visitor): VisitorFormData {
  return Object.fromEntries(
    Object.keys(emptyVisitorForm).map((key) => [key, visitor[key as keyof VisitorFormData]?.toString() ?? '']),
  ) as VisitorFormData;
}
