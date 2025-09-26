

import { InvestigationsBoard } from "@/components/investigations/investigations-board";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InvestigationsPage() {
    return (
        <div className="flex flex-col h-full space-y-6 p-4 md:p-6 lg:p-8">
             <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Active Investigations</CardTitle>
                    <CardDescription>
                        A Kanban-style board to track the status of all ongoing cases.
                    </CardDescription>
                </CardHeader>
            </Card>
            <div className="flex-1">
                <InvestigationsBoard />
            </div>
        </div>
    );
}
