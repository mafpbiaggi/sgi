import type { ComponentProps, ReactNode } from 'react';
import InputError from '@/components/input-error';
import type { SelectOption } from '@/types/select-option';

const control = 'mt-1 w-full rounded-md border p-2';

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
};

function Field({ id, label, error, className, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      {children}
      <InputError message={error} />
    </div>
  );
}

export function TextField({ id, label, error, className, ...input }: FieldProps & ComponentProps<'input'>) {
  return (
    <Field id={id} label={label} error={error} className={className}>
      <input id={id} className={control} {...input} />
    </Field>
  );
}

export function SelectField({
  id,
  label,
  error,
  className,
  options,
  ...select
}: FieldProps & ComponentProps<'select'> & { options: SelectOption[] }) {
  return (
    <Field id={id} label={label} error={error} className={className}>
      <select id={id} className={control} {...select}>
        <option value="">Selecione</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </Field>
  );
}
