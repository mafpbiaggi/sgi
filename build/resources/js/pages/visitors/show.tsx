import { Link } from '@inertiajs/react';
import { DataTable, type Column } from '@/components/data-table';
import type { Visitor } from '@/types/visitor';
import VisitorController, { index } from '@/actions/App/Http/Controllers/VisitorController';
import { createHandlers } from '@/lib/handler';

const { handleEdit, handleDelete } = createHandlers(VisitorController, 'visitante');

type Props = {
    readonly visitor: Visitor;
};

const columns: Column<Visitor>[] = [
    { label: 'Nome', value: (v) => v.name },
    { label: 'Data da Visita', value: (v) => v.visit_date },
    { label: 'Idade', value: (v) => v.age },
    { label: 'Telefone', value: (v) => v.phone },
    { label: 'E-mail', value: (v) => v.email },
    { label: 'Como nos Conheceu', value: (v) => v.referral_source_label },
    { label: 'Qual Rede Social?', value: (v) => v.referral_source_social_media },
    { label: 'Outro', value: (v) => v.referral_source_other },
    { label: 'Meio do Cadastro', value: (v) => v.record_source_label },
];

export default function Show({ visitor }: Props) {
    return (
        <div className="space-y-6 p-6">
            <div className="navTab space-y-6">
                <h1 className="text-2xl font-semibold">Dados do Visitante</h1>
                <DataTable title="" columns={columns} rows={[visitor]} />
                <div className="flex gap-3">
                    <button
                        type="button"
                        aria-label="Editar visitante"
                        onClick={() => handleEdit(visitor.id)}
                        className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                    >
                        Editar
                    </button>
                    <button
                        type="button"
                        aria-label="Excluir membro"
                        onClick={() => handleDelete(visitor.id)}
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
