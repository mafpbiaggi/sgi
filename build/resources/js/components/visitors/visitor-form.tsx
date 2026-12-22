import { Link, type InertiaFormProps } from '@inertiajs/react';
import { index } from '@/actions/App/Http/Controllers/VisitorController';
import { SelectField, TextField } from '../form-fields';
import { maskDate, maskPhone } from '@/lib/masks';
import type { VisitorFormData } from '@/lib/visitor-form';
import type { VisitorOptions } from '@/types/visitor';

type Props = {
  readonly form: InertiaFormProps<VisitorFormData>;
  readonly options: VisitorOptions;
  readonly onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
};

type Mask = (value: string) => string;
type ChangeEvent = { target: { value: string } };

const SOCIAL_MEDIA = '4';
const OTHER = '5';

export default function VisitorForm({ form, options, onSubmit }: Props) {
  const { data, setData, errors, processing } = form;

  const field = (name: keyof VisitorFormData, mask?: Mask) => ({
    id: name,
    value: data[name],
    error: errors[name],
    onChange: (e: ChangeEvent) => setData(name, mask ? mask(e.target.value) : e.target.value),
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-12 gap-4">
        <TextField {...field('visit_date', maskDate)} label="Data da visita" className="col-span-12 md:col-span-2" />
        <TextField {...field('name')} label="Nome" className="col-span-12 md:col-span-8" />
        <TextField {...field('age')} label="Idade" type="number" className="col-span-12 md:col-span-2" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <TextField {...field('phone', maskPhone)} label="Telefone" placeholder="Somente números" />
        <TextField {...field('email')} label="E-mail" type="email" autoComplete="email" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <TextField {...field('attends_church')} label="Frequenta Igreja" placeholder="Sim, Igreja Assembléia de Deus" />
        <TextField {...field('prayer_request')} label="Pedido de Oração" placeholder="Sim, pela família" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <SelectField {...field('referral_source')} label="Como nos Conheceu" options={options.referral_source_options} />
        <TextField
          {...field('referral_source_social_media')}
          label="Redes Sociais"
          placeholder="YouTube ou Instagram"
          disabled={data.referral_source !== SOCIAL_MEDIA}
        />
        <TextField
          {...field('referral_source_other')}
          label="Outro"
          disabled={data.referral_source !== OTHER}
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={processing}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {processing ? 'Salvando...' : 'Salvar'}
        </button>

        <Link href={index().url} className="rounded-md border px-4 py-2 text-sm">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
