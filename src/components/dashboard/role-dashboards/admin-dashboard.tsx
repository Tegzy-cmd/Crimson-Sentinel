
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ShieldCheck, UserCog, SlidersHorizontal, FileClock, Share2, KanbanSquare } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const DashboardWidget = ({ icon: Icon, title, description, href }: { icon: React.ElementType, title: string, description: string, href?: string }) => (
    <Card className="h-full flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-between">
            <p className="text-xs text-muted-foreground">{description}</p>
            {href && (
                <div className="mt-4">
                    <Button asChild variant="secondary" size="sm">
                        <Link href={href}>Go to Section</Link>
                    </Button>
                </div>
            )}
        </CardContent>
    </Card>
);


export function AdminDashboard() {
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Administrator Control Panel</CardTitle>
                    <CardDescription>System governance and high-level investigative oversight.</CardDescription>
                </CardHeader>
            </Card>
            <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <DashboardWidget
                    icon={ShieldCheck}
                    title="System Health Monitor"
                    description="Node sync status, blockchain integrity, and AI model uptime."
                    href="/dashboard/system-health"
                />
                <DashboardWidget
                    icon={UserCog}
                    title="User Management Panel"
                    description="Create/disable accounts and assign user roles."
                    href="/dashboard/user-management"
                />
                <DashboardWidget
                    icon={SlidersHorizontal}
                    title="RBAC Policy Configurator"
                    description="Define and manage role-based access control permissions."
                    href="/dashboard/rbac-config"
                />
                <DashboardWidget
                    icon={FileClock}
                    title="Audit Trail Viewer"
                    description="Real-time log of every action taken within the system."
                    href="/dashboard/audit-trail"
                />
                 <DashboardWidget
                    icon={Share2}
                    title="Case Correlation Map"
                    description="View network graphs linking related crimes, suspects, and locations."
                    href="/dashboard/correlation-map"
                />
                <DashboardWidget
                    icon={KanbanSquare}
                    title="Active Investigations"
                    description="Track all cases on a Kanban-style board (Pending, Active, Solved)."
                    href="/dashboard/investigations"
                />
            </div>
        </div>
    );
}
