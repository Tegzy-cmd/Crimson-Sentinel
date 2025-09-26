
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BookLock, History, Bell, FileDown } from "lucide-react";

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

export function AuditorDashboard() {
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Auditor Dashboard</CardTitle>
                    <CardDescription>Transparency and integrity verification.</CardDescription>
                </CardHeader>
            </Card>
            <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <DashboardWidget
                    icon={BookLock}
                    title="Immutable Logs Viewer"
                    description="Access all hash-verified blockchain records for integrity checks."
                />
                <DashboardWidget
                    icon={History}
                    title="Activity Timeline"
                    description="View a complete, non-modifiable log of user actions."
                />
                <DashboardWidget
                    icon={Bell}
                    title="Anomaly Detection Alerts"
                    description="AI-flagged suspicious access patterns or potential policy breaches."
                />
                <DashboardWidget
                    icon={FileDown}
                    title="Downloadable Reports"
                    description="Generate non-editable compliance and activity reports."
                />
            </div>
        </div>
    );
}
