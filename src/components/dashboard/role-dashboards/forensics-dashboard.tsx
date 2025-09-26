
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Beaker, Fingerprint, ListChecks, History } from "lucide-react";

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

export function ForensicsDashboard() {
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Forensics Dashboard</CardTitle>
                    <CardDescription>Evidence management and verification.</CardDescription>
                </CardHeader>
            </Card>
            <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <DashboardWidget
                    icon={Beaker}
                    title="Evidence Vault"
                    description="Upload and manage blockchain-anchored evidence with hash verification."
                />
                <DashboardWidget
                    icon={History}
                    title="Chain-of-Custody Timeline"
                    description="Visualize evidence handoffs and access history."
                />
                <DashboardWidget
                    icon={Fingerprint}
                    title="Forensics Tools Panel"
                    description="Access tools for metadata extraction and integrity checks."
                />
                <DashboardWidget
                    icon={ListChecks}
                    title="Evidence Requests Queue"
                    description="Review and process evidence requests from investigators."
                />
            </div>
        </div>
    );
}
