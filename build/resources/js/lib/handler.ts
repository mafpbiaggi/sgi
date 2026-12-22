import { router } from '@inertiajs/react';

type ResourceRoutes = {
    show: (id: number) => { url: string };
    edit: (id: number) => { url: string };
    destroy: (id: number) => { url: string };
};

export function createHandlers(routes: ResourceRoutes, resourceName = 'registro') {
    return {
        handleShow: (id: number) => router.visit(routes.show(id).url),
        handleEdit: (id: number) => router.visit(routes.edit(id).url),
        handleDelete: (id: number) => {
            if (confirm(`Deseja realmente excluir este ${resourceName}?`)) {
                router.delete(routes.destroy(id).url);
            }
        },
    };
}
