
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useMemo } from 'react';
import { Button } from './ui/button';
import { Bell, LogOut, UserCheck } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import type { UserRole } from '@/lib/types';

export function DashboardHeader() {
  const pathname = usePathname();
  const { user, role, setRole } = useAuth();

  const title = useMemo(() => {
    if (pathname.includes('citizens/')) {
        return 'Citizen Profile';
    }
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length === 1) return 'Dashboard';
    return segments[1]
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }, [pathname]);
  
  const roles: UserRole[] = ["Administrator", "Investigator", "Forensics Officer", "Command", "Clerk", "Auditor"];

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-xl font-semibold font-heading">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
             <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-9 w-9 border-2 border-primary/50">
                  <AvatarImage src={user?.photoURL || "https://picsum.photos/seed/user-avatar/40/40"} alt={user?.displayName || 'User'} />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuLabel>
                <p className="font-semibold">{user?.displayName || 'John Doe'}</p>
                <p className="text-xs text-muted-foreground font-normal">{user?.email || 'officer@npf.gov.ng'}</p>
            </DropdownMenuLabel>
             <DropdownMenuSeparator />
             <DropdownMenuRadioGroup value={role} onValueChange={(value) => setRole(value as UserRole)}>
                <DropdownMenuLabel className="flex items-center gap-2 text-xs font-semibold text-muted-foreground"><UserCheck className="h-4 w-4" /> Select Role</DropdownMenuLabel>
                {roles.map((r) => (
                    <DropdownMenuRadioItem key={r} value={r} className="text-xs">
                        {r}
                    </DropdownMenuRadioItem>
                ))}
             </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
             <DropdownMenuItem asChild>
              <Link href="/">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

