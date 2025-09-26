'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { AppUser, UserRole } from '@/lib/types';
import { Loader2, User } from 'lucide-react';

const allRoles: UserRole[] = ['Administrator', 'Investigator', 'Forensics Officer', 'Command', 'Clerk', 'Auditor'];

type EditUserModalProps = {
    user: AppUser;
    isOpen: boolean;
    onClose: () => void;
    onSave: (uid: string, data: Partial<{ role: UserRole, disabled: boolean }>) => Promise<void>;
};

export function EditUserModal({ user, isOpen, onClose, onSave }: EditUserModalProps) {
    const [role, setRole] = useState<UserRole>(user.role);
    const [disabled, setDisabled] = useState(!!user.disabled);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        setRole(user.role);
        setDisabled(!!user.disabled);
    }, [user]);

    const handleSave = async () => {
        setIsSaving(true);
        await onSave(user.uid, { role, disabled });
        setIsSaving(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={`https://picsum.photos/seed/${user.uid}/64/64`} alt={user.displayName || 'User'} />
                            <AvatarFallback><User /></AvatarFallback>
                        </Avatar>
                        <div>
                            <DialogTitle className="font-heading text-2xl">{user.displayName}</DialogTitle>
                            <DialogDescription>{user.email}</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className="py-4 space-y-6">
                    <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="role" className="text-right">Role</Label>
                        <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                            <SelectTrigger id="role" className="col-span-2">
                                <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                                {allRoles.map(r => (
                                    <SelectItem key={r} value={r}>{r}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="status" className="text-right">Account Status</Label>
                        <div className="col-span-2 flex items-center space-x-2">
                            <Switch
                                id="status"
                                checked={!disabled}
                                onCheckedChange={(checked) => setDisabled(!checked)}
                            />
                            <Label htmlFor="status">{disabled ? 'Disabled' : 'Active'}</Label>
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose} disabled={isSaving}>Cancel</Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
