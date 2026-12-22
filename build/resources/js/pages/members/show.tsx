import { Link } from '@inertiajs/react';
import { DataTable, type Column } from '@/components/data-table';
import type { Member } from '@/types/member';
import type { Admission, AdmissionHistory } from '@/types/admission';
import MemberController, { index } from '@/actions/App/Http/Controllers/MemberController';
import { createHandlers } from '@/lib/handler';

type MemberWithAdmission = Member & { current_admission: Admission };

type Props = {
    readonly member: MemberWithAdmission;
    readonly admissions: AdmissionHistory[];
};

const { handleEdit, handleDelete } = createHandlers(MemberController, 'membro');

const personalColumns: Column<MemberWithAdmission>[] = [
    { label: 'Nome', value: (m) => m.name },
    { label: 'Gênero', value: (m) => m.gender_label },
    { label: 'Data de Nascimento', value: (m) => m.birth_date },
    { label: 'Naturalidade', value: (m) => m.birthplace },
];

const addressColumns: Column<MemberWithAdmission>[] = [
    { label: 'Logradouro', value: (m) => m.street },
    { label: 'Número', value: (m) => m.number },
    { label: 'Complemento', value: (m) => m.complement },
    { label: 'Bairro', value: (m) => m.neighborhood },
    { label: 'CEP', value: (m) => m.postal_code },
    { label: 'Cidade', value: (m) => m.city },
    { label: 'Estado', value: (m) => m.state },
];

const contactColumns: Column<MemberWithAdmission>[] = [
    { label: 'E-mail', value: (m) => m.email },
    { label: 'Telefone', value: (m) => m.phone },
    { label: 'Telefone Secundário', value: (m) => m.secondary_phone },
    { label: 'Celular', value: (m) => m.mobile_phone },
];

const complementaryColumns: Column<MemberWithAdmission>[] = [
    { label: 'RG', value: (m) => m.document_rg },
    { label: 'CPF', value: (m) => m.document_cpf },
    { label: 'Nome do Pai', value: (m) => m.father_name },
    { label: 'Nome da Mãe', value: (m) => m.mother_name },
    { label: 'Escolaridade', value: (m) => m.educational_level_label },
    { label: 'Profissão', value: (m) => m.occupation },
];

const maritalColumns: Column<MemberWithAdmission>[] = [
    { label: 'Estado Civil', value: (m) => m.marital_status_label },
    { label: 'Data de Casamento', value: (m) => m.marriage_date },
    { label: 'Nome do Cônjuge', value: (m) => m.spouse_name },
];

const churchColums: Column<MemberWithAdmission>[] = [
    { label: 'Tipo', value: (m) => m.current_admission.membership_type_label },
    { label: 'Situação', value: (m) => m.current_admission.membership_status_label },
    { label: 'Sob Disciplina', value: (m) => m.is_under_discipline_label },
    { label: 'Batizado', value: (m) => m.is_baptized_label },
    { label: 'Data de Batismo', value: (m) => m.baptism_date },
    { label: 'Igreja de Batismo', value: (m) => m.baptism_church },
    { label: 'Pastor de Batismo', value: (m) => m.baptism_pastor },
    { label: 'Professou a Fé', value: (m) => m.has_professed_faith_label },
    { label: 'Data da Profissão de Fé', value: (m) => m.profession_of_faith_date },
    { label: 'Igreja da Profissão de Fé', value: (m) => m.profession_of_faith_church },
    { label: 'Pastor da Profissão de Fé', value: (m) => m.profession_of_faith_pastor },
    { label: 'Última Igreja', value: (m) => m.last_church },
];

const admissionColums: Column<MemberWithAdmission>[] = [
    { label: 'Ordem de Admissão', value: (m) => m.current_admission.admission_order },
    { label: 'Data de Admissão', value: (m) => m.current_admission.admission_date },
    { label: 'Ata de Admissão', value: (m) => m.current_admission.admission_minute },
    { label: 'Motivo de Admissão', value: (m) => m.current_admission.admission_reason_label },
    { label: 'Data de Demissão', value: (m) => m.current_admission.dismissal_date },
    { label: 'Ata de Demissão', value: (m) => m.current_admission.dismissal_minute },
    { label: 'Motivo de Demissão', value: (m) => m.current_admission.dismissal_reason_label },
];

const historyColumns = ['Tipo', 'Ordem de Admissão', 'Ata de Admissão', 'Usuário', 'Data de Movimentação'];

function AdmissionHistoryTable({ admissions }: Readonly<{ admissions: AdmissionHistory[] }>) {
    return (
        <div>
            <h2 className="mb-3 text-xl font-semibold">Movimentações de Ata</h2>
            <div className="table-container overflow-hidden rounded-lg border">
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

export default function Show({ member, admissions }: Props) {
    return (
        <div className="space-y-6 p-6">
            <div className="navTab space-y-6">
                <h1 className="text-2xl font-semibold">Dados do Membro</h1>
                <DataTable title="Pessoal" columns={personalColumns} rows={[member]} />
                <DataTable title="Endereço" columns={addressColumns} rows={[member]} />
                <DataTable title="Contatos" columns={contactColumns} rows={[member]} />
                <DataTable title="Dados Complementares" columns={complementaryColumns} rows={[member]} />
                <DataTable title="Dados Conjugais" columns={maritalColumns} rows={[member]} />
                <DataTable title="Dados Eclesiásticos" columns={churchColums} rows={[member]} />
                <DataTable title="Admissão/Demissão" columns={admissionColums} rows={[member]} />
                <AdmissionHistoryTable admissions={admissions} />
                <div className="flex gap-3">
                    <button
                        type="button"
                        aria-label="Editar membro"
                        onClick={() => handleEdit(member.id)}
                        className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                    >
                        Editar
                    </button>
                    <button
                        type="button"
                        aria-label="Excluir membro"
                        onClick={() => handleDelete(member.id)}
                        className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                    >
                        Deletar
                    </button>
                    <Link href={index().url} className="rounded-md border px-4 py-2 text-sm">
                        Voltar
                    </Link>
                </div>
            </div>
        </div>
    );
}
