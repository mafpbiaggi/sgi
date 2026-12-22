import type { Value } from '@/types/value';
import type { SelectOption } from '@/types/select-option';

export type MemberOptions = {
  membership_type_options: SelectOption[];
  membership_status_options: SelectOption[];
  admission_reason_options: SelectOption[];
  dismissal_reason_options: SelectOption[];
  gender_options: SelectOption[];
  marital_status_options: SelectOption[];
  educational_level_options: SelectOption[];
  is_under_discipline_options: SelectOption[];
  is_baptized_options: SelectOption[];
  has_professed_faith_options: SelectOption[];
};

export type AdmissionHistory = {
  id: number;
  membership_type_label: Value;
  membership_status_label: Value;
  admission_order: Value;
  admission_minute: Value;
  user_name: Value;
  created_at: Value;
};
