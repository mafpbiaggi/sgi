<?php

namespace App\Concerns;

use App\Concerns\DateValidationRules;
use App\Enums\ReferralSource;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;

trait VisitorReportValidationRules
{
    use DateValidationRules;

    /**
     * Get the validation rules used to validate user profiles.
     *
     * @return array<string, array<int, ValidationRule|array<mixed>|string>>
     */
    protected function visitorReportRules(): array
    {
        return [
            'visit_date_from' => [...$this->visitorDateRules(), 'before_or_equal:visit_date_to'],
            'visit_date_to' => [...$this->visitorDateRules(), 'after_or_equal:visit_date_from'],
            'age_from' => [...$this->visitorAgeRules(), Rule::when(fn () => filled($this->input('age_to')), ['lte:age_to'])],
            'age_to' => [...$this->visitorAgeRules(), Rule::when(fn () => filled($this->input('age_from')), ['gte:age_from'])],
            'referral_source' => $this->visitorReferralSourceRules(),
        ];
    }

    /**
     * Get the validation rule used to validate field referral_source.
     *
     * @return array<int, ValidationRule|array<mixed>|string>
     */
    protected function visitorReferralSourceRules(): array
    {
        return [
            'nullable',
            Rule::enum(ReferralSource::class)
        ];
    }

    /**
     * Get the validation rule used to validate date fields.
     *
     * @return array<int, ValidationRule|array<mixed>|string>
     */
    protected function visitorDateRules(): array
    {
        return $this->nullableDateRules();
    }

    /**
     * Get the validation rule used to validate age fields.
     *
     * @return array<int, ValidationRule|array<mixed>|string>
     */
    protected function visitorAgeRules(): array
    {
        return ['nullable', 'integer', 'min:0', 'max:110'];
    }
}
