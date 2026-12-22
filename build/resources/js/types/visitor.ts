import type { Value } from '@/types/value';
import type { SelectOption } from '@/types/select-option';

export type Visitor = {
    id: number;
    visit_date: Value;
    name: Value;
    age: Value;
    phone: Value;
    email: Value;
    attends_church: Value;
    prayer_request: Value;
    referral_source: Value;
    referral_source_label: Value;
    referral_source_social_media: Value;
    referral_source_other: Value;
    record_source: Value;
    record_source_label: Value;
};

export type VisitorOptions = {
  referral_source_options: SelectOption[];
};