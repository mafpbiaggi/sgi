export type Column<T> = {
    label: string;
    value: (item: T) => string | number | null | undefined;
};

type DataTableProps<T> = {
    title: string;
    columns: Column<T>[];
    rows: T[];
};

export function DataTable<T>({ title, columns, rows }: Readonly<DataTableProps<T>>) {
    return (

        <section>
            <h2 className="mb-3 text-xl font-semibold">{title}</h2>
            <div className="table-container overflow-hidden rounded-lg border">
                <table className="min-w-full text-sm">
                    <tbody>
                        {columns.map(({ label, value }) => (
                            <tr key={label} className="border-t first:border-t-0">
                                <th scope="row" className="w-48 bg-muted p-3 text-left">
                                    {label}
                                </th>
                                {rows.map((row, index) => (
                                    <td key={index} className="p-3">
                                        {value(row) ?? '—'}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>


    );
}
