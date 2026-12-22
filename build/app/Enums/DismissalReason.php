<?php

namespace App\Enums;

enum DismissalReason: int
{
    case Transfer = 1;
    case Death = 2;
    case ExclusionByDiscipline = 3;
    case ExclusionByRequest = 4;
    case ExclusionByAbsense = 5;
    case Ordination = 6;
    case Jurisdiction = 7;

    public function label(): string
    {
        return match ($this) {
            self::Transfer => 'Tranferência',
            self::Death => 'Falecimento',
            self::ExclusionByDiscipline => 'Exclusão por Disciplina',
            self::ExclusionByRequest => 'Exclusão a Pedido',
            self::ExclusionByAbsense => 'Exclusão por Ausência',
            self::Ordination => 'Ordenação',
            self::Jurisdiction => 'Jurisdição Assumida por outra Igreja',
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
