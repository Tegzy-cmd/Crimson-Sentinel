import { AiAnalysisClient } from "@/components/ai/ai-analysis-client";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AiAnalysisPage() {
    return (
        <div className="space-y-6">
             <Card className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">AI-Powered Profile Analysis</CardTitle>
                    <CardDescription className="text-primary-foreground/80">
                        Leverage generative AI to analyze and correlate information from multiple crime reports and suspect profiles. The AI identifies potential connections and suggests updates to profiles.
                    </CardDescription>
                </CardHeader>
            </Card>
            <AiAnalysisClient />
        </div>
    );
}
