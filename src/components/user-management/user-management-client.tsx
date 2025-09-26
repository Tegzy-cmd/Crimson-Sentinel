'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Search, User, UserCog, UserPlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getAllUsers, updateUser } from '@/firebase/users';
import type { AppUser, UserRole } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { EditUserModal } from './edit-user-modal';
import Link from 'next/link';

const roleBadgeVariants = cva('font-semibold', {
    variants: {
        role: {
            'Administrator': 'bg-red-500/20 text-red-500 border-red-500/30',
            'Command': 'bg-amber-500/20 text-amber-500 border-amber-500/30',
            'Investigator': 'bg-blue-500/20 text-blue-500 border-blue-500/30',
            'Forensics Officer': 'bg-purple-500/20 text-purple-500 border-purple-500/30',
            'Auditor': 'bg-green-500/20 text-green-500 border-green-500/30',
            'Clerk': 'bg-gray-500/20 text-gray-500 border-gray-500/30',
        },
    },
});

export function UserManagementClient() {
    const [users, setUsers] = useState<AppUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingUser, setEditingUser] = useState<AppUser | null>(null);
    const { toast } = useToast();

    const fetchUsers = async () => {
        try {
            const userList = await getAllUsers();
            setUsers(userList);
        } catch (error) {
            console.error(error);
            toast({
                title: 'Error Fetching Users',
                description: 'Could not load user data. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleUpdateUser = async (uid: string, data: Partial<{ role: UserRole, disabled: boolean }>) => {
        try {
            await updateUser(uid, data);
            toast({
                title: 'User Updated',
                description: 'The user has been successfully updated.',
            });
            // Refresh user list
            fetchUsers();
            setEditingUser(null);
        } catch (error) {
            console.error(error);
            toast({
                title: 'Update Failed',
                description: 'Could not update user. Please try again.',
                variant: 'destructive',
            });
        }
    };

    const filteredUsers = useMemo(() => {
        return users.filter(user =>
            user.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [users, searchTerm]);

    return (
        <>
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="font-heading text-2xl">User Management</CardTitle>
                            <CardDescription>Manage officer accounts, roles, and permissions.</CardDescription>
                        </div>
                        <Button asChild>
                            <Link href="/register">
                                <UserPlus />
                                Provision New Officer
                            </Link>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between gap-2 mb-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name or email..."
                                className="pl-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Full Name</TableHead>
                                    <TableHead className="hidden sm:table-cell">Email</TableHead>
                                    <TableHead className="hidden md:table-cell">Role</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <TableRow key={i}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Skeleton className="h-10 w-10 rounded-full" />
                                                    <Skeleton className="h-4 w-32" />
                                                </div>
                                            </TableCell>
                                            <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-48" /></TableCell>
                                            <TableCell className="hidden md:table-cell"><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                                            <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                                            <TableCell className="text-right"><Skeleton className="h-8 w-8 rounded-md" /></TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    filteredUsers.map(user => (
                                        <TableRow key={user.uid} className={cn(user.disabled && "bg-muted/30 text-muted-foreground")}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarImage src={`https://picsum.photos/seed/${user.uid}/40/40`} alt={user.displayName || 'User'} />
                                                        <AvatarFallback><User /></AvatarFallback>
                                                    </Avatar>
                                                    <span className="font-medium">{user.displayName || 'N/A'}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="hidden sm:table-cell">{user.email}</TableCell>
                                            <TableCell className="hidden md:table-cell">
                                                <Badge variant="outline" className={cn(roleBadgeVariants({ role: user.role }))}>
                                                    {user.role}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={user.disabled ? "secondary" : "default"}>
                                                    {user.disabled ? 'Disabled' : 'Active'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreHorizontal />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => setEditingUser(user)}>
                                                            <UserCog className="mr-2 h-4 w-4" /> Edit User
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            {editingUser && (
                <EditUserModal
                    user={editingUser}
                    isOpen={!!editingUser}
                    onClose={() => setEditingUser(null)}
                    onSave={handleUpdateUser}
                />
            )}
        </>
    );
}
