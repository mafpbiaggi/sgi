<?php

namespace App\Enums;

enum MembershipStatus: int
{
    case Active = 1;
    case SeparatedRol = 2;
    case Dismissed = 3;
    case Pending = 4;

    public function label(): string
    {
        return match ($this) {
            self::Active => 'Ativo',
            self::SeparatedRol => 'Rol separado',
            self::Dismissed => 'Demitido',
            self::Pending => 'Pendente',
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
