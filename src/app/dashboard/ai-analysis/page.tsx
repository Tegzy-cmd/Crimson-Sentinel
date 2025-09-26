
'use client';

import { AiAnalysisClient } from "@/components/ai/ai-analysis-client";
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { checkRole } from "@/lib/roles";
import { Lock } from "lucide-react";

export default function AiAnalysisPage() {
    const { role } = useAuth();
    const hasAccess = checkRole(role, ['Administrator', 'Investigator', 'Command']);

    if (!hasAccess) {
        return (
            <Card className="flex flex-col items-center justify-center p-8 text-center h-96">
                <CardHeader>
                    <Lock className="mx-auto h-12 w-12 text-destructive" />
                    <CardTitle className="mt-4 font-heading text-2xl">Access Denied</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription>
                        Your current role <span className="font-semibold text-primary">({role})</span> does not have permission to access the AI Analysis module.
                    </CardDescription>
                </CardContent>
            </Card>
        );
    }
    
    return (
        <div className="space-y-6 p-4 md:p-6 lg:p-8">
             <Card className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground">
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">AI-Powered Profile Analysis</CardTitle>
                    <CardDescription className="text-primary-foreground/80">
                        Leverage generative AI to analyze and correlate information from multiple crime reports and suspect profiles. The AI identifies potential connections and suggests updates to profiles.
                    </CardDescription>
                </CardHeader>
            </Card>
            <AiAnalysisClient />
        </div>
    );
}
