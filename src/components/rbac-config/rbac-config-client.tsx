
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import type { UserRole } from '@/lib/types';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { ScrollArea } from '../ui/scroll-area';
import { BookCopy, BrainCircuit, FileClock, PenSquare, Server, SlidersHorizontal, UserCog, UserPlus } from 'lucide-react';
import { CommittingPolicyAnimation } from './committing-policy-animation';

type Permission = 'viewReports' | 'fileReports' | 'editReports' | 'manageEvidence' | 'viewProfiles' | 'editProfiles' | 'runAiAnalysis' | 'viewAuditLogs' | 'manageUsers' | 'viewSystemHealth' | 'configureRbac';

type PermissionsConfig = Record<UserRole, Record<Permission, boolean>>;

const allPermissions: { id: Permission, label: string, description: string, icon: React.ElementType }[] = [
    { id: 'viewReports', label: 'View Reports', description: 'Can view crime report details.', icon: BookCopy },
    { id: 'fileReports', label: 'File Reports', description: 'Can create new crime reports.', icon: PenSquare },
    { id: 'editReports', label: 'Edit Reports', description: 'Can change report status and details.', icon: PenSquare },
    { id: 'manageEvidence', label: 'Manage Evidence', description: 'Can upload and hash evidence.', icon: FileClock },
    { id: 'viewProfiles', label: 'View Profiles', description: 'Can view citizen profiles.', icon: UserCog },
    { id: 'editProfiles', label: 'Edit Profiles', description: 'Can edit citizen profile information.', icon: UserCog },
    { id: 'runAiAnalysis', label: 'Run AI Analysis', description: 'Can use all AI analysis and correlation tools.', icon: BrainCircuit },
    { id: 'viewAuditLogs', label: 'View Audit Logs', description: 'Can access the immutable audit trail.', icon: FileClock },
    { id: 'manageUsers', label: 'Manage Users', description: 'Can create, disable, and manage user accounts.', icon: UserPlus },
    { id: 'viewSystemHealth', label: 'View System Health', description: 'Can monitor node status and system integrity.', icon: Server },
    { id: 'configureRbac', label: 'Configure RBAC', description: 'Can modify these role permissions.', icon: SlidersHorizontal },
];

const initialPermissions: PermissionsConfig = {
    'Administrator': { viewReports: true, fileReports: true, editReports: true, manageEvidence: true, viewProfiles: true, editProfiles: true, runAiAnalysis: true, viewAuditLogs: true, manageUsers: true, viewSystemHealth: true, configureRbac: true },
    'Investigator': { viewReports: true, fileReports: true, editReports: true, manageEvidence: true, viewProfiles: true, editProfiles: false, runAiAnalysis: true, viewAuditLogs: false, manageUsers: false, viewSystemHealth: false, configureRbac: false },
    'Forensics Officer': { viewReports: true, fileReports: true, editReports: false, manageEvidence: true, viewProfiles: true, editProfiles: false, runAiAnalysis: false, viewAuditLogs: false, manageUsers: false, viewSystemHealth: false, configureRbac: false },
    'Command': { viewReports: true, fileReports: false, editReports: true, manageEvidence: false, viewProfiles: true, editProfiles: false, runAiAnalysis: true, viewAuditLogs: true, manageUsers: false, viewSystemHealth: true, configureRbac: false },
    'Clerk': { viewReports: true, fileReports: true, editReports: false, manageEvidence: false, viewProfiles: false, editProfiles: false, runAiAnalysis: false, viewAuditLogs: false, manageUsers: false, viewSystemHealth: false, configureRbac: false },
    'Auditor': { viewReports: true, fileReports: false, editReports: false, manageEvidence: false, viewProfiles: false, editProfiles: false, runAiAnalysis: false, viewAuditLogs: true, manageUsers: false, viewSystemHealth: false, configureRbac: false },
};

export function RbacConfigClient() {
    const [permissions, setPermissions] = useState<PermissionsConfig>(initialPermissions);
    const [isCommitting, setIsCommitting] = useState(false);
    const { toast } = useToast();

    const handlePermissionChange = (role: UserRole, permission: Permission, checked: boolean) => {
        setPermissions(prev => ({
            ...prev,
            [role]: {
                ...prev[role],
                [permission]: checked,
            }
        }));
    };

    const handleSaveChanges = () => {
        setIsCommitting(true);
        // Simulate a delay for animation
        setTimeout(() => {
            console.log("Saving new RBAC policy and pushing hash to blockchain:", permissions);
            toast({
                title: 'Policy Saved and Committed',
                description: 'New RBAC configuration has been saved and a record has been committed to the blockchain audit log.',
            });
            setIsCommitting(false);
        }, 10000);
    };

    const roles: UserRole[] = Object.keys(permissions) as UserRole[];
    const jsonPreview = JSON.stringify(permissions, null, 2);

    if (isCommitting) {
        return <CommittingPolicyAnimation />;
    }

    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">RBAC Policy Configurator</CardTitle>
                    <CardDescription>Define permissions for each user role. Changes are audited on the blockchain.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[65vh] w-full">
                        <Table className="w-full">
                            <TableHeader className="sticky top-0 bg-background z-10">
                                <TableRow>
                                    <TableHead className="w-[200px]">Role</TableHead>
                                    {allPermissions.map(p => (
                                        <TableHead key={p.id} className="text-center">
                                            <div className="flex flex-col items-center gap-1">
                                                <p.icon className="h-5 w-5" />
                                                <span className="text-xs font-normal">{p.label}</span>
                                            </div>
                                        </TableHead>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {roles.map(role => (
                                    <TableRow key={role}>
                                        <TableCell className="font-semibold">{role}</TableCell>
                                        {allPermissions.map(p => (
                                            <TableCell key={p.id} className="text-center">
                                                <Checkbox
                                                    checked={permissions[role][p.id]}
                                                    onCheckedChange={(checked) => handlePermissionChange(role, p.id, !!checked)}
                                                    disabled={role === 'Administrator'}
                                                />
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </CardContent>
                <CardFooter className="flex justify-end border-t pt-4">
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button size="lg">Save Changes</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Confirm Policy Change</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Are you sure you want to save and commit these permission changes? This action will be permanently recorded on the blockchain audit trail.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleSaveChanges}>Save & Commit</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </CardFooter>
            </Card>

            <Card className="font-mono">
                <CardHeader>
                    <CardTitle className="font-heading text-xl">Live Policy Preview</CardTitle>
                    <CardDescription>The current policy configuration in JSON format.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[60vh] bg-muted/50 p-4 rounded-md text-xs border">
                        <pre><code>{jsonPreview}</code></pre>
                    </ScrollArea>
                </CardContent>
                 <CardFooter className="flex flex-col items-stretch gap-2 pt-4 border-t">
                    <Button variant="secondary">Download JSON</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
