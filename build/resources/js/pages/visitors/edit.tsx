import { useForm } from '@inertiajs/react';
import { update } from '@/actions/App/Http/Controllers/VisitorController';
import VisitorForm from '@/components/visitors/visitor-form';
import { visitorToForm, type Visitor } from '@/lib/visitor-form';
import type { VisitorOptions } from '@/types/visitor';

type Props = {
  readonly visitor: Visitor;
  readonly options: VisitorOptions;
};

export default function Edit({ visitor, options }: Props) {
  const form = useForm(visitorToForm(visitor));

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    form.put(update(visitor.id).url);
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="mb-6 text-2xl font-semibold">Editar visitante</h1>
      <VisitorForm form={form} options={options} onSubmit={submit} />
    </div>
  );
}
