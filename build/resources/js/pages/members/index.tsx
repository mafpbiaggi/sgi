import { Link, router } from '@inertiajs/react';
import { create, edit, destroy } from '@/actions/App/Http/Controllers/MemberController';
import { ArrowLeft, ArrowRight, Trash } from 'lucide-react';
import { useState } from 'react';

type Tab = 'active' | 'separated' | 'dismissed';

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

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};

type Props = {
    readonly members_active: Paginated<Member>;
    readonly members_separated: Paginated<Member>;
    readonly members_dismissed: Paginated<Member>;
    readonly total_active: number;
    readonly total_separated: number;
    readonly total_dismissed: number;
};

const columns = ['Ordem de Admissão', 'Data de Admissão', 'Nome', 'Celular', 'E-mail'];

function handleDelete(id: number) {
    if (confirm('Deseja realmente excluir este membro?')) {
        router.delete(destroy(id).url);
    }
}

function handleEdit(id: number) {
    router.visit(edit(id).url);
}

function PageLink({ href, children }: Readonly<{ href: string; children: React.ReactNode }>) {
    return (
        <Link href={href} preserveScroll preserveState className="rounded-md border px-3 py-1.5 text-sm">
            {children}
        </Link>
    );
}

function Panel({ id, label, members, total, visible }: Readonly<{
    id: Tab;
    label: string;
    members: Paginated<Member>;
    total: number;
    visible: boolean;
}>) {
    return (
        <div role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={!visible}>
            <h2 className="text-right">Total de membros {label}: {total}</h2>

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
                                    <td key={i} onClick={() => handleEdit(m.id)} className="cursor-pointer p-3">
                                        {value}
                                    </td>
                                ))}
                                <td className="p-3 text-right">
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
    ] as const;

    return (
        <div className="space-y-6 p-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Membros</h1>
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
                        {tab.label}
                    </button>
                ))}
            </div>

            {tabs.map((tab) => (
                <Panel
                    key={tab.id}
                    id={tab.id}
                    label={tab.totalLabel}
                    members={tab.members}
                    total={tab.total}
                    visible={activeTab === tab.id}
                />
            ))}
        </div>
    );
}
