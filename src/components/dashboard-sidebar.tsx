
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  PenSquare,
  BookCopy,
  BrainCircuit,
  Users,
  UploadCloud,
  Share2,
  KanbanSquare,
  Server,
  UserCog,
  FileClock,
  SlidersHorizontal,
} from 'lucide-react';
import { Icons } from '@/components/icons';
import { useAuth } from '@/hooks/use-auth';
import { checkRole } from '@/lib/roles';


export function DashboardSidebar() {
  const pathname = usePathname();
  const { role } = useAuth();

  const menuItems = [
    {
        group: 'Main',
        items: [
            { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Administrator', 'Investigator', 'Forensics Officer', 'Command', 'Clerk', 'Auditor'] },
        ]
    },
    {
        group: 'Investigation',
        items: [
            { href: '/dashboard/records', label: 'Crime Records', icon: BookCopy, roles: ['Administrator', 'Investigator', 'Forensics Officer', 'Command', 'Clerk', 'Auditor'] },
            { href: '/dashboard/citizens', label: 'Citizens', icon: Users, roles: ['Administrator', 'Investigator', 'Forensics Officer', 'Command', 'Clerk', 'Auditor'] },
            { href: '/dashboard/report-crime', label: 'File Report', icon: PenSquare, roles: ['Administrator', 'Investigator', 'Forensics Officer'] },
            { href: '/dashboard/investigations', label: 'Investigations', icon: KanbanSquare, roles: ['Administrator', 'Investigator', 'Command'] },
        ]
    },
    {
        group: 'Analysis',
        items: [
            { href: '/dashboard/ai-analysis', label: 'AI Analysis', icon: BrainCircuit, roles: ['Administrator', 'Investigator', 'Command'] },
            { href: '/dashboard/correlation-map', label: 'Correlation Map', icon: Share2, roles: ['Administrator', 'Investigator', 'Command'] },
        ]
    },
    {
        group: 'Admin',
        items: [
             { href: '/dashboard/system-health', label: 'System Health', icon: Server, roles: ['Administrator', 'Command'] },
             { href: '/dashboard/user-management', label: 'User Management', icon: UserCog, roles: ['Administrator'] },
             { href: '/dashboard/rbac-config', label: 'RBAC Config', icon: SlidersHorizontal, roles: ['Administrator'] },
             { href: '/dashboard/audit-trail', label: 'Audit Trail', icon: FileClock, roles: ['Administrator', 'Auditor'] },
             { href: '/upload-data', label: 'Upload Data', icon: UploadCloud, roles: ['Administrator'] },
        ]
    }
];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Icons.logo className="size-8 text-sidebar-primary" />
          <span className="text-xl font-bold font-heading text-sidebar-foreground">
            Crimson Sentinel
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
            {menuItems.map((group) => {
                const filteredItems = group.items.filter(item => checkRole(role, item.roles));
                if (filteredItems.length === 0) return null;

                return (
                    <SidebarGroup key={group.group}>
                        <SidebarGroupLabel>{group.group}</SidebarGroupLabel>
                        {filteredItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                            <Link href={item.href} passHref>
                                <SidebarMenuButton
                                asChild
                                isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                                tooltip={item.label}
                                className="data-[active=true]:border-l-2 data-[active=true]:border-sidebar-primary data-[active=true]:pl-[calc(0.5rem-2px)]"
                                >
                                <div>
                                    <item.icon />
                                    <span>{item.label}</span>
                                </div>
                                </SidebarMenuButton>
                            </Link>
                            </SidebarMenuItem>
                        ))}
                    </SidebarGroup>
                )
            })}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
