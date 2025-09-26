
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PenSquare, Share2, KanbanSquare, BrainCircuit } from "lucide-react";
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const DashboardWidget = ({ icon: Icon, title, description, href }: { icon: React.ElementType, title: string, description: string, href?: string }) => {
    
    const content = (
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
    
    return content;
};

export function InvestigatorDashboard() {
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Investigator Dashboard</CardTitle>
                    <CardDescription>Frontline crime reporting and intelligence analysis.</CardDescription>
                </CardHeader>
            </Card>
             <div className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <DashboardWidget
                    icon={PenSquare}
                    title="Quick Report Creation"
                    description="File new crime reports and upload initial evidence."
                    href="/dashboard/report-crime"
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
                    description="Track your cases on a Kanban-style board (Pending, Active, Solved)."
                    href="/dashboard/investigations"
                />
                <DashboardWidget
                    icon={BrainCircuit}
                    title="AI Insights Panel"
                    description="Get AI-suggested links, suspect profiles, and behavioral analysis."
                    href="/dashboard/ai-analysis"
                />
            </div>
        </div>
    );
}
