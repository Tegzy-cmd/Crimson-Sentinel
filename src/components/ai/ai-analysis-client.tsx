'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { analyzeCrimeProfiles } from '@/ai/flows/analyze-crime-profiles-with-ai';
import type { AnalyzeCrimeProfilesOutput } from '@/ai/flows/analyze-crime-profiles-with-ai';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { crimeReports, suspectProfiles } from '@/lib/data';

const initialCrimeReports = JSON.stringify(
  crimeReports.filter(r => r.caseId === 'CR-2024-001' || r.caseId === 'CR-2024-006'),
  null,
  2
);
const initialSuspectProfiles = JSON.stringify(
  suspectProfiles.filter(s => s.profileId === 'SP-001'),
  null,
  2
);

export function AiAnalysisClient() {
  const [crimeReportsInput, setCrimeReportsInput] = useState(initialCrimeReports);
  const [suspectProfilesInput, setSuspectProfilesInput] = useState(initialSuspectProfiles);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeCrimeProfilesOutput | null>(null);
  const { toast } = useToast();

  const handleAnalysis = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await analyzeCrimeProfiles({
        crimeReports: crimeReportsInput,
        suspectProfiles: suspectProfilesInput,
      });
      setResult(output);
    } catch (error) {
      console.error('AI analysis failed:', error);
      toast({
        title: 'Analysis Failed',
        description: 'An error occurred while analyzing the data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const formattedUpdatedProfiles = result?.updatedSuspectProfiles ? JSON.stringify(JSON.parse(result.updatedSuspectProfiles), null, 2) : '';

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Crime Reports (JSON)</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={crimeReportsInput}
              onChange={(e) => setCrimeReportsInput(e.target.value)}
              className="min-h-[300px] font-mono text-xs"
              placeholder="Paste crime reports JSON here..."
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Suspect Profiles (JSON)</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={suspectProfilesInput}
              onChange={(e) => setSuspectProfilesInput(e.target.value)}
              className="min-h-[300px] font-mono text-xs"
              placeholder="Paste suspect profiles JSON here..."
            />
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-center">
        <Button onClick={handleAnalysis} disabled={isLoading} size="lg">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Analyze with AI
        </Button>
      </div>

      {isLoading && (
        <div className="text-center p-8">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">AI is analyzing connections...</p>
        </div>
      )}

      {result && (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">AI Analysis Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Potential Connections</h3>
                        <p className="text-sm text-muted-foreground bg-muted p-4 rounded-md">{result.potentialConnections}</p>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Updated Suspect Profiles</CardTitle>
                </CardHeader>
                <CardContent>
                     <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                        <code className="text-sm font-mono">{formattedUpdatedProfiles}</code>
                    </pre>
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
