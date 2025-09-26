
'use client';

import { CorrelationMap } from "@/components/correlation-map/correlation-map";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getCitizenProfiles, getCrimeReports } from "@/firebase/service";
import { useAuth } from "@/hooks/use-auth";
import { checkRole } from "@/lib/roles";
import type { CitizenProfile, CrimeReport } from "@/lib/types";
import { Lock } from "lucide-react";
import { useEffect, useState } from "react";

export default function CorrelationMapPage() {
    const { role } = useAuth();
    const hasAccess = checkRole(role, ['Administrator', 'Investigator', 'Command']);
    const [crimeReports, setCrimeReports] = useState<CrimeReport[]>([]);
    const [citizenProfiles, setCitizenProfiles] = useState<CitizenProfile[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [reports, profiles] = await Promise.all([
                    getCrimeReports(),
                    getCitizenProfiles(),
                ]);
                setCrimeReports(reports);
                setCitizenProfiles(profiles);
            } catch (error) {
                console.error("Failed to fetch data for correlation map:", error);
            } finally {
                setLoading(false);
            }
        }
        if (hasAccess) {
            fetchData();
        } else {
            setLoading(false);
        }
    }, [hasAccess]);

    if (!hasAccess) {
        return (
            <Card className="flex flex-col items-center justify-center p-8 text-center h-96">
                <CardHeader>
                    <Lock className="mx-auto h-12 w-12 text-destructive" />
                    <CardTitle className="mt-4 font-heading text-2xl">Access Denied</CardTitle>
                </CardHeader>
                <CardDescription>
                    Your current role <span className="font-semibold text-primary">({role})</span> does not have permission to access this module.
                </CardDescription>
            </Card>
        );
    }
    
    return (
        <div className="space-y-6 h-full flex flex-col p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Case Correlation Map</CardTitle>
                    <CardDescription>
                        An interactive network graph linking crimes, suspects, locations, and evidence from the blockchain ledger.
                    </CardDescription>
                </CardHeader>
            </Card>
            <div className="flex-1 h-[70vh] w-full">
                 {loading ? (
                    <Skeleton className="w-full h-full" />
                 ) : (
                    <CorrelationMap reports={crimeReports} profiles={citizenProfiles} />
                 )}
            </div>
        </div>
    );
}
