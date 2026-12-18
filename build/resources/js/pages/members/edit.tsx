import { useForm } from '@inertiajs/react';
import { update } from '@/actions/App/Http/Controllers/MemberController';
import MemberForm from '@/components/members/member-form';
import { memberToForm, type Member } from '@/lib/member-form';
import type { AdmissionHistory, MemberOptions } from '@/types/member';

type Props = {
  readonly member: Member;
  readonly admissions: AdmissionHistory[];
  readonly options: MemberOptions;
};

const historyColumns = ['Tipo', 'Ordem de Admissão', 'Ata de Admissão', 'Usuário', 'Data de Movimentação'];

function AdmissionHistoryTable({ admissions }: Readonly<{ admissions: AdmissionHistory[] }>) {
  return (
    <div className="py-10">
      <h1 className="mb-3 text-2xl font-semibold">Histórico</h1>
      <div className="overflow-hidden rounded-lg border table-container">
        <table className="min-w-full text-sm">
          <thead className="bg-muted">
            <tr>
              {historyColumns.map((column) => (
                <th key={column} className="p-3 text-left">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {admissions.map((a) => (
              <tr key={a.id} className="border-t">
                <td className="p-3">{a.membership_type_label}</td>
                <td className="p-3">{a.admission_order}</td>
                <td className="p-3">{a.admission_minute}</td>
                <td className="p-3">{a.user_name}</td>
                <td className="p-3">{a.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Edit({ member, admissions, options }: Props) {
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
        <AdmissionHistoryTable admissions={admissions} />
      </div>
    </div>
  );
}
