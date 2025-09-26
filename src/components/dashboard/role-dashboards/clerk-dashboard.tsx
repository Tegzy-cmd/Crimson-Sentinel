
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PenSquare, History } from "lucide-react";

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

export function ClerkDashboard() {
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Data Entry Dashboard</CardTitle>
                    <CardDescription>Simplified data input and submission tracking.</CardDescription>
                </CardHeader>
            </Card>
             <div className="grid gap-6 mt-6 md:grid-cols-2">
                <DashboardWidget
                    icon={PenSquare}
                    title="Simplified Crime Entry Form"
                    description="Guided form for inputting case metadata without technical jargon."
                />
                <DashboardWidget
                    icon={History}
                    title="Submission History"
                    description="View a history of all the records you have personally entered."
                />
            </div>
        </div>
    );
}
