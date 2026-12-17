import { useState } from 'react';
import { generate } from '@/actions/App/Http/Controllers/Reports/VisitorReportController';
import { maskDate } from "@/lib/masks";
import InputError from '@/components/input-error';

type SelectOption = {
    value: string; label: string
};

type Props = {
    readonly csrfToken: string;
    readonly options: {
        referral_source_options: SelectOption[];
    };
};

function Field({ name, label, options }: Readonly<{ name: string; label: string; options: SelectOption[] }>) {
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium">{label}</label>
            <select
                id={name}
                name={name}
                defaultValue=""
                className="mt-1 w-full rounded-md border p-2"
            >
                <option value="">Todas as Origens</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
        </div>
    );
}

function FieldDate({ name, label, placeholder, error }: Readonly<{ name: string; label: string; placeholder?: string, error?: string }>) {
    const [value, setValue] = useState('');

    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium">{label}</label>
            <input
                id={name}
                name={name}
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => setValue(maskDate(e.target.value))}
                className="mt-1 w-full rounded-md border p-2"
            />
            {error && <InputError message={error} />}
        </div>
    );
}

function FieldAge({ name, label, placeholder, error }: Readonly<{ name: string; label: string; placeholder?: string, error?: string }>) {
    const [value, setValue] = useState('');

    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium">{label}</label>
            <input
                id={name}
                name={name}
                type="text"
                inputMode="numeric"
                placeholder={placeholder}
                min={0}
                max={110}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="mt-1 w-full rounded-md border p-2"
            />
            {error && <InputError message={error} />}
        </div>
    );
}

export default function Create({ options, csrfToken }: Props) {
    return (
        <div className="space-y-6 p-6">
            <h1 className="mb-6 text-2xl font-semibold">Relatório de Visitantes</h1>

            <form
                method="POST"
                action={generate().url}
                target="_blank"
                className="space-y-4"
            >
                <input type="hidden" name="_token" value={csrfToken} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <fieldset aria-describedby="visit_date-help" className="rounded-md border px-4 py-3">
                        <legend className="px-2 text-sm font-medium">Data da Visita</legend>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <FieldDate name="visit_date_from" label="De" placeholder="dd/mm/aaaa" />
                            <FieldDate name="visit_date_to" label="Até" placeholder="dd/mm/aaaa" />
                        </div>
                        <p id="visit_date-help" className="mt-3 text-xs text-muted-foreground">
                            Deixe em branco ou preencha só um dos campos para não limitar o período.
                        </p>
                    </fieldset>

                    <fieldset aria-describedby="age-help" className="rounded-md border px-4 py-3">
                        <legend className="px-2 text-sm font-medium">Idade (Anos)</legend>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <FieldAge name="age_from" label="Mínima" placeholder="Ex: 0" />
                            <FieldAge name="age_to" label="Máxima" placeholder="Ex: 110" />
                        </div>
                        <p id="age-help" className="mt-3 text-xs text-muted-foreground">
                            Preencha só um dos campos para filtrar a partir de uma idade ou até ela.
                        </p>
                    </fieldset>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Field name="referral_source" label="Como nos Conheceu" options={options.referral_source_options} />
                </div>

                <div className="flex gap-4 py-3">
                    <button
                        type="submit"
                        className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                    >
                        Gerar PDF
                    </button>
                </div>
            </form >
        </div >
    );
}
