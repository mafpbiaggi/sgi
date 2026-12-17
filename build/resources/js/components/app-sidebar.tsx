import { Link, usePage } from '@inertiajs/react';
import { LayoutGrid, FileCog, User, UserPen, Users, BookUser, ShieldCheck, FileText } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';


const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Identidade & Acesso',
        href: '#',
        icon: FileCog,
        children: [
            { title: 'Usuários', href: '/users', icon: User },
            { title: 'Grupos', href: '/roles', icon: Users },
            { title: 'Permissões', href: '/permissions', icon: ShieldCheck },
        ],
    },
    {
        title: 'Membros',
        href: '/members',
        icon: BookUser,
    },
    {
        title: 'Visitantes',
        href: '/visitors',
        icon: UserPen,
    },
    {
        title: 'Relatórios',
        href: '#',
        icon: FileText,
        children: [
            { title: 'Membros', href: '/reports/members', icon: BookUser },
            { title: 'Visitantes', href: '/reports/visitors', icon: UserPen },
        ],
    },

];

const footerNavItems: NavItem[] = [];

export function AppSidebar() {
    const appVersion = usePage().props.appVersion as string;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
                <div className="px-4 text-left text-xs text-sidebar-foreground/40 group-data-[collapsible=icon]:hidden">
                    {appVersion}
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
