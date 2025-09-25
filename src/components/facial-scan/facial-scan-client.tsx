'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, ScanFace, Search } from 'lucide-react';
import { generateMugshotFromDescription } from '@/ai/flows/generate-mugshot-from-description';
import { findMatchingCitizens } from '@/ai/flows/find-matching-citizens';
import { citizenProfiles as allCitizenProfiles } from '@/lib/data';
import { CitizenProfile } from '@/lib/types';
import { CitizenCard } from '../citizens/citizen-card';
import { Skeleton } from '../ui/skeleton';

export function FacialScanClient() {
  const [description, setDescription] = useState('A man in his late 20s, slim build, with a short beard and a scar on his right cheek. He has short black hair.');
  const [isGeneratingMugshot, setIsGeneratingMugshot] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [mugshotUri, setMugshotUri] = useState<string | null>(null);
  const [matchingCitizens, setMatchingCitizens] = useState<CitizenProfile[]>([]);
  const { toast } = useToast();

  const handleGenerateMugshot = async () => {
    setIsGeneratingMugshot(true);
    setMugshotUri(null);
    setMatchingCitizens([]);
    try {
      const { mugshotDataUri } = await generateMugshotFromDescription({ description });
      setMugshotUri(mugshotDataUri);
    } catch (error) {
      console.error('Mugshot generation failed:', error);
      toast({
        title: 'Mugshot Generation Failed',
        description: 'An error occurred while generating the image. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGeneratingMugshot(false);
    }
  };

  const handleScanDatabase = async () => {
    if (!mugshotUri) return;
    setIsScanning(true);
    setMatchingCitizens([]);
    try {
      const { matchingCitizenIds } = await findMatchingCitizens({ 
        mugshotDataUri: mugshotUri,
        citizenProfiles: allCitizenProfiles,
      });

      const matchedProfiles = allCitizenProfiles.filter(p => matchingCitizenIds.includes(p.profileId));
      setMatchingCitizens(matchedProfiles);
      
      toast({
        title: "Scan Complete",
        description: `Found ${matchedProfiles.length} potential match(es).`
      })

    } catch (error) {
      console.error('Citizen scanning failed:', error);
      toast({
        title: 'Database Scan Failed',
        description: 'An error occurred while scanning the citizen database. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsScanning(false);
    }
  };


  return (
    <div className="grid lg:grid-cols-3 gap-6 items-start">
      {/* Left Column: Input and Generation */}
      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Suspect Description</CardTitle>
            <CardDescription>Provide a detailed description of the person of interest.</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[150px]"
              placeholder="e.g., Male, late 30s, tall, with a beard and a visible tattoo on the neck..."
              disabled={isGeneratingMugshot || isScanning}
            />
            <Button onClick={handleGenerateMugshot} disabled={isGeneratingMugshot || !description} className="w-full">
              {isGeneratingMugshot ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Generate Mugshot
            </Button>
          </CardContent>
        </Card>

        {isGeneratingMugshot ? (
            <Card className="flex flex-col items-center justify-center p-6 aspect-square">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">AI is generating mugshot...</p>
                <p className="text-xs text-muted-foreground/50">This may take a moment.</p>
            </Card>
        ) : mugshotUri && (
            <Card>
                <CardHeader>
                    <CardTitle>Generated Mugshot</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="aspect-square relative w-full rounded-md overflow-hidden border">
                         <Image src={mugshotUri} alt="Generated Mugshot" fill className="object-cover" />
                    </div>
                    <Button onClick={handleScanDatabase} disabled={isScanning} className="w-full" variant="secondary">
                        {isScanning ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ): (
                            <ScanFace className="mr-2 h-4 w-4" />
                        )}
                        Scan Citizen Database
                    </Button>
                </CardContent>
            </Card>
        )}
      </div>

      {/* Right Column: Scan Results */}
      <div className="lg:col-span-2">
        <Card className="min-h-[600px]">
            <CardHeader>
                <CardTitle>Scan Results</CardTitle>
                <CardDescription>Potential matches from the citizen database will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
                {isScanning ? (
                     <div className="grid gap-6 md:grid-cols-2">
                        <Skeleton className="h-[500px] w-full" />
                        <Skeleton className="h-[500px] w-full" />
                     </div>
                ): matchingCitizens.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2">
                        {matchingCitizens.map(citizen => (
                            <CitizenCard key={citizen.profileId} profile={citizen} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center p-12 min-h-[400px]">
                        <Search className="h-16 w-16 text-muted-foreground/30 mb-4" />
                        <h3 className="text-lg font-semibold">No Matches Found</h3>
                        <p className="text-muted-foreground">Generate a mugshot and scan the database to see results.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
