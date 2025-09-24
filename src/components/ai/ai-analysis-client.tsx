'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { analyzeCrimeProfiles } from '@/ai/flows/analyze-crime-profiles-with-ai';
import type { AnalyzeCrimeProfilesOutput } from '@/ai/flows/analyze-crime-profiles-with-ai';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, User, Fingerprint } from 'lucide-react';
import { crimeReports, suspectProfiles as allSuspectProfiles } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { SuspectProfile } from '@/lib/types';


const initialCrimeReports = JSON.stringify(
  crimeReports.filter(r => r.caseId === 'CR-2024-001' || r.caseId === 'CR-2024-006'),
  null,
  2
);
const initialSuspectProfiles = JSON.stringify(
  allSuspectProfiles.filter(s => s.profileId === 'SP-001'),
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
  
  let updatedProfiles: SuspectProfile[] = [];
  try {
      updatedProfiles = result?.updatedSuspectProfiles ? JSON.parse(result.updatedSuspectProfiles) : [];
  } catch (error) {
      console.error("Failed to parse updated suspect profiles", error);
  }

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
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
                <CardContent className="space-y-4">
                    {updatedProfiles.map(profile => (
                       <Card key={profile.profileId} className="p-4">
                           <div className="flex flex-col sm:flex-row items-start gap-4">
                               <Avatar className="w-20 h-20 border self-start">
                                   {profile.profilePictureUrl && <AvatarImage src={profile.profilePictureUrl} alt={profile.name} />}
                                   <AvatarFallback>
                                       <User className="w-8 h-8"/>
                                   </AvatarFallback>
                               </Avatar>
                               <div className="flex-1">
                                   <CardTitle className="text-xl">{profile.name}</CardTitle>
                                   <CardDescription>Profile ID: {profile.profileId}</CardDescription>
                                   <div className="mt-2 text-sm text-muted-foreground space-y-1">
                                       <p><strong>Age:</strong> {profile.age}</p>
                                       <p><strong>Gender:</strong> {profile.gender}</p>
                                       <p><strong>Last Known Address:</strong> {profile.lastKnownAddress}</p>
                                       <p><strong>Distinguishing Features:</strong> {profile.distinguishingFeatures}</p>
                                   </div>
                               </div>
                               {profile.biometrics && (
                                <div className="text-center p-2 rounded-lg bg-muted self-start mt-2 sm:mt-0">
                                    <Fingerprint className="h-10 w-10 text-primary mx-auto"/>
                                    <p className="text-xs text-muted-foreground mt-1 font-semibold">Biometrics on File</p>
                                </div>
                               )}
                           </div>
                           {profile.biometrics && (
                            <div className="mt-4 p-3 rounded-md bg-muted/50">
                                <h4 className="font-semibold mb-2 text-sm">Biometric Data</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs font-mono text-muted-foreground">
                                    {profile.biometrics.fingerprintHash && <p><strong>Fingerprint:</strong> {profile.biometrics.fingerprintHash}</p>}
                                    {profile.biometrics.retinalScanHash && <p><strong>Retina:</strong> {profile.biometrics.retinalScanHash}</p>}
                                    {profile.biometrics.dnaSignature && <p><strong>DNA:</strong> {profile.biometrics.dnaSignature}</p>}
                                </div>
                            </div>
                           )}
                           <div className="mt-4">
                                <h4 className="font-semibold mb-2">Previous Offenses</h4>
                                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                    {profile.previousOffenses.map((offense, index) => (
                                        <li key={index}>{offense.offense} on {new Date(offense.date).toLocaleDateString()} (Case: {offense.caseId})</li>
                                    ))}
                                </ul>
                           </div>
                           <div className="mt-4">
                                <h4 className="font-semibold mb-2">Known Associates</h4>
                                {profile.knownAssociates.length > 0 ? (
                                    <ul className="list-disc list-inside text-sm text-muted-foreground">
                                        {profile.knownAssociates.map(associate => <li key={associate}>{associate}</li>)}
                                    </ul>
                                ): (
                                    <p className="text-sm text-muted-foreground">None listed.</p>
                                )}
                           </div>
                       </Card>
                    ))}
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
