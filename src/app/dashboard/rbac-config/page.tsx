
'use client';

import { RbacConfigClient } from "@/components/rbac-config/rbac-config-client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { checkRole } from "@/lib/roles";
import { Lock } from "lucide-react";

export default function RbacConfigPage() {
    const { role } = useAuth();
    const hasAccess = checkRole(role, ['Administrator']);

    if (!hasAccess) {
        return (
            <div className="p-4 md:p-6 lg:p-8">
                <Card className="flex flex-col items-center justify-center p-8 text-center h-96">
                    <CardHeader>
                        <Lock className="mx-auto h-12 w-12 text-destructive" />
                        <CardTitle className="mt-4 font-heading text-2xl">Access Denied</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            Your current role <span className="font-semibold text-primary">({role})</span> does not have permission to access the RBAC Policy Configurator.
                        </CardDescription>
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <RbacConfigClient />
        </div>
    );
}
