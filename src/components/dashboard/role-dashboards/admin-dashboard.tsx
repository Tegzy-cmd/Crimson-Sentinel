
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ShieldCheck, Users, SlidersHorizontal, ShieldAlert, FileClock } from "lucide-react";

const DashboardWidget = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
);


export function AdminDashboard() {
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Administrator Control Panel</CardTitle>
                    <CardDescription>System governance and configuration.</CardDescription>
                </CardHeader>
            </Card>
            <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
                <DashboardWidget
                    icon={ShieldCheck}
                    title="System Health Monitor"
                    description="Node sync status, blockchain integrity, and AI model uptime."
                />
                <DashboardWidget
                    icon={Users}
                    title="User Management Panel"
                    description="Create/disable accounts and assign user roles."
                />
                <DashboardWidget
                    icon={SlidersHorizontal}
                    title="RBAC Policy Configurator"
                    description="Define and manage role-based access control permissions."
                />
                <DashboardWidget
                    icon={FileClock}
                    title="Audit Trail Viewer"
                    description="Real-time log of every action taken within the system."
                />
                 <DashboardWidget
                    icon={ShieldAlert}
                    title="Security Policies"
                    description="Configure data retention policies and security settings."
                />
            </div>
        </div>
    );
}
