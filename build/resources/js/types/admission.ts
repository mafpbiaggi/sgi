import type { Value } from '@/types/value';

export type Admission = {
    id: number;
    membership_type_label: Value;
    membership_status_label: Value;
    admission_order: Value;
    admission_date: Value;
    admission_minute: Value;
    admission_reason: Value;
    admission_reason_label: Value;
    dismissal_date: Value;
    dismissal_minute: Value;
    dismissal_reason: Value;
    dismissal_reason_label: Value;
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
