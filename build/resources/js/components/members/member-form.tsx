import { Link, type InertiaFormProps } from '@inertiajs/react';
import { index } from '@/actions/App/Http/Controllers/MemberController';
import { maskDate, maskPhone, maskRg, maskCpf } from '@/lib/masks';
import { usePostalCodeLookup } from '@/hooks/use-postal-code-lookup';
import type { MemberFormData } from '@/lib/member-form';
import type { MemberOptions } from '@/types/member';
import { SelectField, TextField } from '../form-fields';

type Props = {
  readonly form: InertiaFormProps<MemberFormData>;
  readonly options: MemberOptions;
  readonly onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
};

type Mask = (value: string) => string;
type ChangeEvent = { target: { value: string } };
type TopKey = Exclude<keyof MemberFormData, 'admission'>;
type AdmissionKey = keyof MemberFormData['admission'];
type GeoKey = 'street' | 'neighborhood' | 'city' | 'state';

const col = {
  2: 'col-span-12 md:col-span-2',
  3: 'col-span-12 md:col-span-3',
  4: 'col-span-12 md:col-span-4',
  6: 'col-span-12 md:col-span-6',
  8: 'col-span-12 md:col-span-8',
} as const;

const row = 'grid grid-cols-12 gap-4';

export default function MemberForm({ form, options, onSubmit }: Props) {
  const { data, setData, errors, processing } = form;

  const postal = usePostalCodeLookup((fields) => setData((prev) => ({ ...prev, ...fields })));

  const field = (name: TopKey, mask?: Mask) => ({
    id: name,
    value: data[name],
    error: errors[name],
    onChange: (e: ChangeEvent) => setData(name, mask ? mask(e.target.value) : e.target.value),
  });

  const admission = (name: AdmissionKey, mask?: Mask) => ({
    id: name,
    value: data.admission[name],
    error: errors[`admission.${name}`],
    onChange: (e: ChangeEvent) =>
      setData(`admission.${name}`, mask ? mask(e.target.value) : e.target.value),
  });

  const geo = (name: GeoKey) => ({
    id: name,
    value: postal.loading ? '...' : data[name],
    error: errors[name],
    disabled: postal.loading,
    readOnly: true,
  });

  const isDismissed = data.admission.membership_status !== '3';
  const noSpouse = data.marital_status !== '2' && data.marital_status !== '6';
  const notBaptized = data.is_baptized !== '1';
  const notProfessed = data.has_professed_faith !== '1';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className={row}>
        <SelectField {...admission('membership_type')} label="Tipo" options={options.membership_type_options} className={col[3]} />
        <SelectField {...admission('membership_status')} label="Situação" options={options.membership_status_options} className={col[3]} />
        <SelectField {...field('is_under_discipline')} label="Sob Disciplina" options={options.is_under_discipline_options} className={col[3]} />
        <TextField {...admission('admission_order')} label="Ordem de Admissão" placeholder="Ex: NC1000" className={col[3]} />
      </div>

      <div className={row}>
        <TextField {...admission('admission_date', maskDate)} label="Data de Admissão" placeholder="DD/MM/AAAA" className={col[2]} />
        <TextField {...admission('admission_minute')} label="Ata de Admissão" placeholder="Ex: 123" type="number" className={col[2]} />
        <SelectField {...admission('admission_reason')} label="Motivo de Admissão" options={options.admission_reason_options} className={col[8]} />
      </div>

      <div className={row}>
        <TextField {...admission('dismissal_date', maskDate)} label="Data de Demissão" placeholder="DD/MM/AAAA" disabled={isDismissed} className={col[2]} />
        <TextField {...admission('dismissal_minute')} label="Ata de Demissão" placeholder="Ex: 321" type="number" disabled={isDismissed} className={col[2]} />
        <SelectField {...admission('dismissal_reason')} label="Motivo de Demissão" options={options.dismissal_reason_options} disabled={isDismissed} className={col[8]} />
      </div>

      <div className={row}>
        <TextField {...field('name')} label="Nome" className={col[6]} />
        <SelectField {...field('gender')} label="Gênero" options={options.gender_options} className={col[3]} />
        <TextField {...field('birth_date', maskDate)} label="Data de Nascimento" placeholder="DD/MM/AAAA" className={col[3]} />
      </div>

      <div className={row}>
        <TextField {...field('birthplace')} label="Naturalidade" placeholder="Cidade/UF" className={col[6]} />
        <TextField {...field('document_rg', maskRg)} label="RG" placeholder="Somente números" maxLength={12} className={col[3]} />
        <TextField {...field('document_cpf', maskCpf)} label="CPF" placeholder="Somente números" maxLength={14} className={col[3]} />
      </div>

      <div className={row}>
        <SelectField {...field('marital_status')} label="Estado Civil" options={options.marital_status_options} className={col[3]} />
        <TextField {...field('marriage_date', maskDate)} label="Data de Casamento" placeholder="DD/MM/AAAA" disabled={noSpouse} className={col[3]} />
        <TextField {...field('spouse_name')} label="Nome do Cônjuge" disabled={noSpouse} className={col[6]} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextField {...field('father_name')} label="Nome do Pai" />
        <TextField {...field('mother_name')} label="Nome da Mãe" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SelectField {...field('educational_level')} label="Escolaridade" options={options.educational_level_options} />
        <TextField {...field('occupation')} label="Profissão" placeholder="Ex: Aposentado" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <TextField {...field('phone', maskPhone)} label="Telefone" placeholder="Somente números" maxLength={14} />
        <TextField {...field('secondary_phone', maskPhone)} label="Telefone Secundário" placeholder="Somente números" maxLength={14} />
        <TextField {...field('mobile_phone', maskPhone)} label="Celular" placeholder="Somente números" maxLength={15} />
        <TextField {...field('email')} label="E-mail" type="email" autoComplete="email" />
      </div>

      <div className={row}>
        <TextField {...geo('street')} label="Rua" placeholder="Preencha o CEP" className={col[6]} />
        <TextField {...field('number')} label="Número" ref={postal.numberRef} maxLength={6} className={col[2]} />
        <TextField {...field('complement')} label="Complemento" className={col[4]} />
      </div>

      <div className={row}>
        <TextField {...geo('neighborhood')} label="Bairro" placeholder="Automático" className={col[4]} />
        <TextField
          id="postal_code"
          label="CEP"
          value={data.postal_code}
          onChange={(e) => postal.handlePostalCodeChange(e.target.value)}
          error={errors.postal_code || postal.error || undefined}
          maxLength={9}
          inputMode="numeric"
          placeholder="00000-000"
          className={col[3]}
        />
        <TextField {...geo('city')} label="Cidade" placeholder="Automático" className={col[3]} />
        <TextField {...geo('state')} label="UF" placeholder="Automático" maxLength={2} className={col[2]} />
      </div>

      <div className={row}>
        <SelectField {...field('is_baptized')} label="Batizado" options={options.is_baptized_options} className={col[2]} />
        <TextField {...field('baptism_date', maskDate)} label="Data do Batismo" placeholder="DD/MM/AAAA" disabled={notBaptized} className={col[2]} />
        <TextField {...field('baptism_church')} label="Igreja do Batismo" disabled={notBaptized} className={col[4]} />
        <TextField {...field('baptism_pastor')} label="Pastor do Batismo" disabled={notBaptized} className={col[4]} />
      </div>

      <div className={row}>
        <SelectField {...field('has_professed_faith')} label="Professou a Fé" options={options.has_professed_faith_options} className={col[2]} />
        <TextField {...field('profession_of_faith_date', maskDate)} label="Data da Profissão de Fé" placeholder="DD/MM/AAAA" disabled={notProfessed} className={col[2]} />
        <TextField {...field('profession_of_faith_church')} label="Igreja da Profissão de Fé" disabled={notProfessed} className={col[4]} />
        <TextField {...field('profession_of_faith_pastor')} label="Pastor da Profissão de Fé" disabled={notProfessed} className={col[4]} />
      </div>

      <TextField {...field('last_church')} label="Última Igreja" />

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={processing}
          className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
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
