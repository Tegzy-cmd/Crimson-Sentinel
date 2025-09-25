import { CitizenCard } from "@/components/citizens/citizen-card";
import { citizenProfiles } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CitizensPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Citizen Profiles</CardTitle>
                    <CardDescription>
                        A comprehensive database of all known citizen profiles.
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
