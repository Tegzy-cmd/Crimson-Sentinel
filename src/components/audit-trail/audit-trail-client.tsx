
'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { Search, SlidersHorizontal, Calendar as CalendarIcon, FileDown, Link as LinkIcon, ShieldCheck } from 'lucide-react';
import type { AuditLog, UserRole } from '@/lib/types';
import { cn } from '@/lib/utils';

// Mock Data
const generateMockLogs = (count: number): AuditLog[] => {
    const users = [
        { name: 'Admin One', role: 'Administrator' as UserRole },
        { name: 'Det. Adebayo', role: 'Investigator' as UserRole },
        { name: 'Dr. Anya', role: 'Forensics Officer' as UserRole },
        { name: 'Chief Inspector', role: 'Command' as UserRole },
        { name: 'Data Clerk', role: 'Clerk' as UserRole },
        { name: 'Auditor General', role: 'Auditor' as UserRole },
    ];
    const actions: AuditLog['action'][] = ['CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'SYSTEM'];
    const contexts = ['Crime Report', 'Citizen Profile', 'User Management', 'Blockchain Sync'];

    return Array.from({ length: count }, (_, i) => {
        const user = users[Math.floor(Math.random() * users.length)];
        const action = actions[Math.floor(Math.random() * actions.length)];
        const context = contexts[Math.floor(Math.random() * contexts.length)];
        return {
            id: `log-${Date.now() - i * 1000}`,
            timestamp: new Date(Date.now() - i * 10000).toISOString(),
            user,
            action,
            context,
            details: `Action: ${action} on ${context} ${context === 'Crime Report' ? `(Case #CR-2024-${Math.floor(Math.random()*100)})`: ''}`,
        };
    });
};


const actionConfig: Record<AuditLog['action'], { color: string, icon?: React.ElementType }> = {
    CREATE: { color: 'border-green-500/50 bg-green-500/10 text-green-400' },
    UPDATE: { color: 'border-blue-500/50 bg-blue-500/10 text-blue-400' },
    DELETE: { color: 'border-red-500/50 bg-red-500/10 text-red-400' },
    LOGIN: { color: 'border-gray-500/50 bg-gray-500/10 text-gray-400' },
    SYSTEM: { color: 'border-yellow-500/50 bg-yellow-500/10 text-yellow-400' },
};

const roleBadgeVariants: Record<UserRole, string> = {
    'Administrator': 'bg-red-500/20 text-red-500 border-red-500/30',
    'Command': 'bg-amber-500/20 text-amber-500 border-amber-500/30',
    'Investigator': 'bg-blue-500/20 text-blue-500 border-blue-500/30',
    'Forensics Officer': 'bg-purple-500/20 text-purple-500 border-purple-500/30',
    'Auditor': 'bg-green-500/20 text-green-500 border-green-500/30',
    'Clerk': 'bg-gray-500/20 text-gray-500 border-gray-500/30',
};


export function AuditTrailClient() {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [actionFilter, setActionFilter] = useState('all');
    const [dateRange, setDateRange] = useState<DateRange | undefined>();

    useEffect(() => {
        // Initial load
        const initialLogs = generateMockLogs(20);
        setLogs(initialLogs);

        // Simulate real-time logs
        const interval = setInterval(() => {
            const newLog = generateMockLogs(1)[0];
            newLog.timestamp = new Date().toISOString();
            setLogs(prev => [newLog, ...prev]);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const filteredLogs = useMemo(() => {
        return logs
            .filter(log => {
                const logDate = new Date(log.timestamp);
                const from = dateRange?.from;
                const to = dateRange?.to;
                if (from && logDate < from) return false;
                if (to && logDate > to) return false;
                return true;
            })
            .filter(log => roleFilter === 'all' || log.user.role === roleFilter)
            .filter(log => actionFilter === 'all' || log.action === actionFilter)
            .filter(log =>
                log.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                log.details.toLowerCase().includes(searchTerm.toLowerCase())
            );
    }, [logs, searchTerm, roleFilter, actionFilter, dateRange]);

    return (
        <div className="space-y-6">
            <Card className="font-mono bg-card/80 backdrop-blur-sm border-primary/20">
                <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <CardTitle className="font-heading text-2xl">Audit Trail Viewer</CardTitle>
                            <CardDescription>Real-time log of every action taken within the system.</CardDescription>
                        </div>
                        <div className="flex items-center gap-4">
                            <motion.div 
                                className="flex items-center gap-2 p-2 rounded-lg bg-green-500/10 text-green-400 border border-green-500/20"
                                animate={{boxShadow: ['0 0 0px #10B981', '0 0 10px #10B981', '0 0 0px #10B981']}}
                                transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                            >
                                <LinkIcon className="h-5 w-5" />
                                <span className="font-bold text-sm">Blockchain Integrity: Valid</span>
                            </motion.div>
                             <div className="flex gap-2">
                                <Button variant="secondary" size="sm"><FileDown className="h-4 w-4 mr-2" />Export PDF</Button>
                                <Button variant="secondary" size="sm"><FileDown className="h-4 w-4 mr-2" />Download CSV</Button>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col md:flex-row gap-2 mb-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by user or context..."
                                className="pl-10 font-sans"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                         <div className="flex flex-wrap sm:flex-nowrap gap-2">
                            <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal md:w-[240px]",
                                    !dateRange && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {dateRange?.from ? (
                                    dateRange.to ? (
                                        <>
                                        {format(dateRange.from, "LLL dd, y")} -{" "}
                                        {format(dateRange.to, "LLL dd, y")}
                                        </>
                                    ) : (
                                        format(dateRange.from, "LLL dd, y")
                                    )
                                    ) : (
                                    <span>Pick a date range</span>
                                    )}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={dateRange?.from}
                                    selected={dateRange}
                                    onSelect={setDateRange}
                                    numberOfMonths={2}
                                />
                                </PopoverContent>
                            </Popover>
                             <Select value={roleFilter} onValueChange={setRoleFilter}>
                                <SelectTrigger className="w-full md:w-[180px]">
                                    <SelectValue placeholder="Filter by role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Roles</SelectItem>
                                    {Object.keys(roleBadgeVariants).map(role => (
                                        <SelectItem key={role} value={role}>{role}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={actionFilter} onValueChange={setActionFilter}>
                                <SelectTrigger className="w-full md:w-[180px]">
                                    <SelectValue placeholder="Filter by action" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Actions</SelectItem>
                                    {Object.keys(actionConfig).map(action => (
                                        <SelectItem key={action} value={action}>{action}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="h-[60vh] overflow-y-auto pr-4 space-y-2 font-mono">
                         <AnimatePresence>
                            {filteredLogs.map(log => (
                                <motion.div
                                    key={log.id}
                                    layout
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className={cn("flex gap-4 p-3 rounded-lg border", actionConfig[log.action].color)}
                                >
                                    <div className="text-xs text-muted-foreground pt-0.5">
                                        {new Date(log.timestamp).toLocaleTimeString()}
                                    </div>
                                    <div className="flex-1 grid grid-cols-12 gap-4 items-center">
                                        <div className="col-span-3">
                                            <span className="font-bold text-foreground">{log.user.name}</span>
                                            <Badge variant="outline" className={cn("ml-2 text-xs", roleBadgeVariants[log.user.role])}>{log.user.role}</Badge>
                                        </div>
                                         <div className="col-span-2">
                                            <Badge variant="secondary" className="font-semibold">{log.action}</Badge>
                                        </div>
                                        <div className="col-span-7 text-sm text-muted-foreground">
                                            <span>{log.details}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                         </AnimatePresence>
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
