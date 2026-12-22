<?php

namespace App\Enums;

enum RecordSource: int
{
    case Internal = 1;
    case External = 2;

    public function label(): string
    {
        return match ($this) {
            self::Internal => 'Interno (SGI)',
            self::External => 'Externo (API)',
        };
    }

    public static function options(): array
    {
        return array_map(
            fn(self $case) => ['value' => $case->value, 'label' => $case->label()],
            self::cases(),
        );
    }
}
