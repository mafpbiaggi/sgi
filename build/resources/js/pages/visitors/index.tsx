import { Link } from '@inertiajs/react';
import VisitorController, { create } from '@/actions/App/Http/Controllers/VisitorController';
import type { Visitor } from '@/types/visitor';
import type { PaginationLink } from "@/types/pagination";
import { ArrowLeft, ArrowRight, Trash, Pencil } from 'lucide-react';
import { createHandlers } from '@/lib/handler';

type Props = {
    readonly visitors: {
        data: Visitor[];
        current_page: number;
        last_page: number;
        links: PaginationLink[];
    }
};

const { handleShow, handleEdit, handleDelete } = createHandlers(VisitorController, 'visitante');

export default function Index({ visitors }: Props) {
    const columns = ['Data da Visita', 'Nome', 'Idade', 'Telefone', 'E-mail', 'Origem'];

    return (
        <div className="space-y-6 p-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Visitantes</h1>

                <Link
                    href={create().url}
                    className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                    Novo visitante
                </Link>
            </div>

            <div className="overflow-hidden rounded-lg border table-container">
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
                        {visitors.data.map((visitor) => (
                            <tr key={visitor.id} className="border-t">
                                {[
                                    visitor.visit_date,
                                    visitor.name,
                                    visitor.age,
                                    visitor.phone,
                                    visitor.email,
                                    visitor.referral_source_label,
                                ].map((value, i) => (
                                    <td key={i} onClick={() => handleShow(visitor.id)} className="cursor-pointer p-3">
                                        {value}
                                    </td>
                                ))}
                                <td className="space-x-3 p-3 text-right">
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(visitor.id)}
                                        className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(visitor.id)}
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
                    {visitors.current_page > 1 && (
                        <Link
                            href={visitors.links[0].url ?? '#'}
                            preserveScroll
                            className="rounded-md border px-3 py-1.5 text-sm"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    )}

                    <span className="text-sm">
                        {visitors.current_page} de {visitors.last_page}
                    </span>

                    {visitors.current_page < visitors.last_page && (
                        <Link
                            href={visitors.links.at(-1)?.url ?? '#'}
                            preserveScroll
                            className="rounded-md border px-3 py-1.5 text-sm"
                        >
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
