
'use client';

import { CrimeReportForm } from "@/components/report-crime/crime-report-form";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { checkRole } from "@/lib/roles";
import { Lock } from "lucide-react";


export default function ReportCrimePage() {
    const { role } = useAuth();
    const hasAccess = checkRole(role, ['Administrator', 'Investigator', 'Forensics Officer']);
    
    if (!hasAccess) {
        return (
            <Card className="flex flex-col items-center justify-center p-8 text-center h-96">
                <CardHeader>
                    <Lock className="mx-auto h-12 w-12 text-destructive" />
                    <CardTitle className="mt-4 font-heading text-2xl">Access Denied</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription>
                        Your current role <span className="font-semibold text-primary">({role})</span> does not have permission to file new reports.
                    </CardDescription>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="container mx-auto max-w-3xl py-12">
            <CrimeReportForm />
        </div>
    )
}
