import { SuspectCard } from "@/components/suspects/suspect-card";
import { suspectProfiles } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuspectsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Suspect Profiles</CardTitle>
                    <CardDescription>
                        A comprehensive database of all known suspect profiles.
                    </CardDescription>
                </CardHeader>
            </Card>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {suspectProfiles.map(profile => (
                    <SuspectCard key={profile.profileId} profile={profile} />
                ))}
            </div>
        </div>
    );
}
