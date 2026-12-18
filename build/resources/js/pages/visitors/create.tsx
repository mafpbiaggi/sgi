import { useForm } from '@inertiajs/react';
import { store } from '@/actions/App/Http/Controllers/VisitorController';
import VisitorForm from '@/components/visitors/visitor-form';
import { emptyVisitorForm } from '@/lib/visitor-form';
import type { VisitorOptions } from '@/types/visitor';

type Props = {
  readonly options: VisitorOptions;
};

export default function Create({ options }: Props) {
  const form = useForm(emptyVisitorForm);

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    form.post(store().url);
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="mb-6 text-2xl font-semibold">Novo visitante</h1>
      <VisitorForm form={form} options={options} onSubmit={submit} />
    </div>
  );
}
