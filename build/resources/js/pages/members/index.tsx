import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Trash, Pencil } from 'lucide-react';
import MemberController, { create } from '@/actions/App/Http/Controllers/MemberController';
import { createHandlers } from '@/lib/handler';
import type { Paginated } from '@/types/pagination';
import { useState } from 'react';

type Tab = 'active' | 'separated' | 'dismissed' | 'pending';

type Member = {
    id: number;
    name: string;
    mobile_phone: string;
    email: string;
    current_admission: {
        admission_order: string;
        admission_date: string;
    };
};

type Props = {
    readonly members_active: Paginated<Member>;
    readonly members_separated: Paginated<Member>;
    readonly members_dismissed: Paginated<Member>;
    readonly members_pending: Paginated<Member>;
    readonly total_active: number;
    readonly total_separated: number;
    readonly total_dismissed: number;
    readonly total_pending: number;
    readonly total: number;
};

const { handleShow, handleEdit, handleDelete } = createHandlers(MemberController, 'membro');

function PageLink({ href, children }: Readonly<{ href: string; children: React.ReactNode }>) {
    return (
        <Link href={href} preserveScroll preserveState className="rounded-md border px-3 py-1.5 text-sm">
            {children}
        </Link>
    );
}

function Panel({ id, members, visible }: Readonly<{ id: Tab; members: Paginated<Member>; visible: boolean;}>) {
    const columns = ['Ordem de Admissão', 'Data de Admissão', 'Nome', 'Celular', 'E-mail'];

    return (
        <div role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={!visible}>
            <div className="my-4 overflow-hidden rounded-lg border table-container">
                <table className="min-w-full text-sm">
                    <thead className="bg-muted">
                        <tr>
                            {columns.map((c) => (
                                <th key={c} className="p-3 text-left">{c}</th>
                            ))}
                            <th className="p-3 text-right"></th>
                        </tr>
                    </thead>

                    <tbody>
                        {members.data.map((m) => (
                            <tr key={m.id} className="border-t">
                                {[
                                    m.current_admission.admission_order,
                                    m.current_admission.admission_date,
                                    m.name,
                                    m.mobile_phone,
                                    m.email,
                                ].map((value, i) => (
                                    <td key={i} onClick={() => handleShow(m.id)} className="cursor-pointer p-3">
                                        {value}
                                    </td>
                                ))}
                                <td className="space-x-3 p-3 text-right">
                                    <button
                                        type="button"
                                        aria-label="Editar membro"
                                        onClick={() => handleEdit(m.id)}
                                        className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Excluir membro"
                                        onClick={() => handleDelete(m.id)}
                                        className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                                    >
                                        <Trash className="h-4 w-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="text-center">
                <div className="inline-flex items-center gap-3">
                    {members.prev_page_url && (
                        <PageLink href={members.prev_page_url}><ArrowLeft className="h-4 w-4" /></PageLink>
                    )}

                    <span className="text-sm">{members.current_page} de {members.last_page}</span>

                    {members.next_page_url && (
                        <PageLink href={members.next_page_url}><ArrowRight className="h-4 w-4" /></PageLink>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function Index(props: Props) {
    const [activeTab, setActiveTab] = useState<Tab>('active');

    const tabs = [
        { id: 'active', label: 'Ativos', totalLabel: 'ativos', members: props.members_active, total: props.total_active },
        { id: 'separated', label: 'Rol separado', totalLabel: 'em rol separado', members: props.members_separated, total: props.total_separated },
        { id: 'dismissed', label: 'Demitidos', totalLabel: 'demitidos', members: props.members_dismissed, total: props.total_dismissed },
        { id: 'pending', label: 'Pendentes', totalLabel: 'pendentes', members: props.members_pending, total: props.total_pending },
    ] as const;

    return (
        <div className="space-y-6 p-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Membros ({ props.total })</h1>
                <Link
                    href={create().url}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                    Novo membro
                </Link>
            </div>

            <div role="tablist" className="flex gap-2 border-b">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        id={`tab-${tab.id}`}
                        aria-selected={activeTab === tab.id}
                        aria-controls={`panel-${tab.id}`}
                        onClick={() => setActiveTab(tab.id)}
                        className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium ${activeTab === tab.id
                            ? 'border-primary text-primary'
                            : 'border-transparent text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        {tab.label} ({tab.total})
                    </button>
                ))}
            </div>

            {tabs.map((tab) => (
                <Panel
                    key={tab.id}
                    id={tab.id}
                    members={tab.members}
                    visible={activeTab === tab.id}
                />
            ))}
        </div>
    );
}
