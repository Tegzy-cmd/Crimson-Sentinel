
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PenSquare, Share2, KanbanSquare, BrainCircuit } from "lucide-react";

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

export function InvestigatorDashboard() {
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Investigator Dashboard</CardTitle>
                    <CardDescription>Frontline crime reporting and intelligence analysis.</CardDescription>
                </CardHeader>
            </Card>
             <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
                <DashboardWidget
                    icon={PenSquare}
                    title="Quick Report Creation"
                    description="File new crime reports and upload initial evidence."
                />
                <DashboardWidget
                    icon={Share2}
                    title="Case Correlation Map"
                    description="View network graphs linking related crimes, suspects, and locations."
                />
                <DashboardWidget
                    icon={KanbanSquare}
                    title="Active Investigations"
                    description="Track your cases on a Kanban-style board (Pending, Active, Solved)."
                />
                <DashboardWidget
                    icon={BrainCircuit}
                    title="AI Insights Panel"
                    description="Get AI-suggested links, suspect profiles, and behavioral analysis."
                />
            </div>
        </div>
    );
}
