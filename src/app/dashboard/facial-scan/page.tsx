import { FacialScanClient } from "@/components/facial-scan/facial-scan-client";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FacialScanPage() {
    return (
        <div className="space-y-6">
             <Card className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">AI-Powered Facial Scan</CardTitle>
                    <CardDescription className="text-primary-foreground/80">
                        Generate a photorealistic mugshot from a description and scan the citizen database for potential matches.
                    </CardDescription>
                </CardHeader>
            </Card>
            <FacialScanClient />
        </div>
    );
}
