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
  ScanFace
} from 'lucide-react';
import { Icons } from '@/components/icons';

const menuItems = [
    {
        group: 'Main',
        items: [
            { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ]
    },
    {
        group: 'Investigation',
        items: [
            { href: '/dashboard/records', label: 'Crime Records', icon: BookCopy },
            { href: '/dashboard/citizens', label: 'Citizens', icon: Users },
            { href: '/dashboard/report-crime', label: 'File Report', icon: PenSquare },
        ]
    },
    {
        group: 'Analysis',
        items: [
            { href: '/dashboard/ai-analysis', label: 'AI Analysis', icon: BrainCircuit },
            { href: '/dashboard/facial-scan', label: 'Facial Scan', icon: ScanFace },
        ]
    }
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Icons.logo className="size-8 text-sidebar-primary" />
          <span className="text-xl font-bold font-headline text-sidebar-foreground">
            Crimson Sentinel
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
            {menuItems.map((group) => (
                <SidebarGroup key={group.group}>
                    <SidebarGroupLabel>{group.group}</SidebarGroupLabel>
                    {group.items.map((item) => (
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
            ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
