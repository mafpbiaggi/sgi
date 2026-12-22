import type { Value } from '@/types/value';

export const emptyMemberForm = {
  admission: {
    membership_type: '',
    membership_status: '',
    admission_order: '',
    admission_date: '',
    admission_reason: '',
    admission_minute: '',
    dismissal_date: '',
    dismissal_reason: '',
    dismissal_minute: '',
  },
  name: '',
  gender: '',
  birth_date: '',
  birthplace: '',
  document_rg: '',
  document_cpf: '',
  marital_status: '',
  marriage_date: '',
  spouse_name: '',
  father_name: '',
  mother_name: '',
  email: '',
  phone: '',
  secondary_phone: '',
  mobile_phone: '',
  street: '',
  number: '',
  complement: '',
  neighborhood: '',
  postal_code: '',
  city: '',
  state: '',
  educational_level: '',
  occupation: '',
  is_under_discipline: '',
  is_baptized: '',
  baptism_date: '',
  baptism_church: '',
  baptism_pastor: '',
  has_professed_faith: '',
  profession_of_faith_date: '',
  profession_of_faith_church: '',
  profession_of_faith_pastor: '',
  last_church: '',
};

export type MemberFormData = typeof emptyMemberForm;

type NullableFields<T> = { [K in keyof T]: Value };

export type Member = { id: number } & NullableFields<Omit<MemberFormData, 'admission'>> & {
  current_admission: NullableFields<MemberFormData['admission']> | null;
};

function fill<T extends Record<string, string>>(empty: T, source?: object | null): T {
  const values = (source ?? {}) as Record<string, Value | undefined>;

  return Object.fromEntries(
    Object.keys(empty).map((key) => [key, values[key]?.toString() ?? '']),
  ) as T;
}

export function memberToForm(member: Member): MemberFormData {
  const { admission, ...fields } = emptyMemberForm;

  return {
    ...fill(fields, member),
    admission: fill(admission, member.current_admission),
  };
}
