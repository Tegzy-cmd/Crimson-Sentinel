
'use client';

import { StatsCard } from "@/components/dashboard/stats-card";
import { CrimeTrendsChart } from "@/components/dashboard/crime-trends-chart";
import { CrimeHotspotsChart } from "@/components/dashboard/crime-hotspots-chart";
import { getCrimeReports } from "@/firebase/service";
import type { CrimeReport } from "@/lib/types";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCheck, CheckSquare, BarChart, AlertTriangle, Map, UserCog } from "lucide-react";

const DashboardWidget = ({ icon: Icon, title, value, description }: { icon: React.ElementType, title: string, value: string, description: string }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
);


export function CommandDashboard() {
    const [crimeReports, setCrimeReports] = useState<CrimeReport[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        async function fetchData() {
            try {
                const reports = await getCrimeReports();
                setCrimeReports(reports);
            } catch (error) {
                toast({
                    title: "Failed to load dashboard data",
                    description: "Could not fetch crime reports from the database.",
                    variant: "destructive",
                });
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [toast]);

    const totalReports = crimeReports.length;
    const openCases = crimeReports.filter(r => r.status === 'Open').length;
    const investigatingCases = crimeReports.filter(r => r.status === 'Under Investigation').length;
    const closedCases = crimeReports.filter(r => r.status === 'Closed').length;

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Skeleton className="h-28" />
                    <Skeleton className="h-28" />
                    <Skeleton className="h-28" />
                    <Skeleton className="h-28" />
                </div>
                <div className="grid gap-6 xl:grid-cols-2">
                    <Skeleton className="h-80" />
                    <Skeleton className="h-80" />
                </div>
                 <div className="grid gap-6 md:grid-cols-2">
                    <Skeleton className="h-24" />
                    <Skeleton className="h-24" />
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <DashboardWidget 
                    title="Total Reports" 
                    value={totalReports.toString()} 
                    icon={BarChart} 
                    description="All crime reports filed" 
                />
                <DashboardWidget 
                    title="Open Cases" 
                    value={openCases.toString()} 
                    icon={AlertTriangle}
                    description="New cases requiring attention" 
                />
                <DashboardWidget 
                    title="Under Investigation" 
                    value={investigatingCases.toString()} 
                    icon={UserCheck} 
                    description="Cases actively being investigated"
                />
                <DashboardWidget 
                    title="Closed Cases" 
                    value={closedCases.toString()} 
                    icon={CheckSquare} 
                    description="Successfully resolved cases"
                />
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
                <CrimeTrendsChart reports={crimeReports} />
                <CrimeHotspotsChart reports={crimeReports} />
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Approval Center</CardTitle>
                        <CheckSquare className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">Review and approve key actions like arrests, charges, and evidence releases.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Officer Performance Tracker</CardTitle>
                        <UserCog className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">Monitor investigator activity, case load, and successful outcomes.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
