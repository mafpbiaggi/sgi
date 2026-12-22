import { useForm } from '@inertiajs/react';
import { update } from '@/actions/App/Http/Controllers/MemberController';
import MemberForm from '@/components/members/member-form';
import { memberToForm, type Member } from '@/lib/member-form';
import type { MemberOptions } from '@/types/member';

type Props = {
  readonly member: Member;
  readonly options: MemberOptions;
};

export default function Edit({ member, options }: Props) {
  const form = useForm(memberToForm(member));

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    form.put(update(member.id).url);
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="mb-6 text-2xl font-semibold">Editar membro</h1>
      <div className="navTab">
        <MemberForm form={form} options={options} onSubmit={submit} />
      </div>
    </div>
  );
}
