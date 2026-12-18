import { useForm } from '@inertiajs/react';
import { store } from '@/actions/App/Http/Controllers/MemberController';
import MemberForm from '@/components/members/member-form';
import { emptyMemberForm } from '@/lib/member-form';
import type { MemberOptions } from '@/types/member';

type Props = {
  readonly options: MemberOptions;
};

export default function Create({ options }: Props) {
  const form = useForm(emptyMemberForm);

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    form.post(store().url);
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="mb-6 text-2xl font-semibold">Novo membro</h1>
      <MemberForm form={form} options={options} onSubmit={submit} />
    </div>
  );
}
