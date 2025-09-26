import { CitizenCard } from "@/components/citizens/citizen-card";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCitizenProfiles } from "@/firebase/service";
import type { CitizenProfile } from "@/lib/types";

export default async function CitizensPage() {
    const citizenProfiles: CitizenProfile[] = await getCitizenProfiles();

    return (
        <div className="space-y-6 p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">Citizen Profiles</CardTitle>
                    <CardDescription>
                        A comprehensive database of all known citizen profiles, loaded directly from the secure database.
                    </CardDescription>
                </CardHeader>
            </Card>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {citizenProfiles.map(profile => (
                    <CitizenCard key={profile.profileId} profile={profile} />
                ))}
            </div>
        </div>
    );
}
