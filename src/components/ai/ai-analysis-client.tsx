
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { analyzeCrimeProfiles } from '@/ai/flows/analyze-crime-profiles-with-ai';
import type { AnalyzeCrimeProfilesOutput } from '@/ai/flows/analyze-crime-profiles-with-ai';
import { generateAiAnalysisReport } from '@/ai/flows/generate-ai-analysis-report';
import type { GenerateAiAnalysisReportOutput } from '@/ai/flows/generate-ai-analysis-report';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, User, Search, FileText } from 'lucide-react';
import { crimeReports, suspectProfiles as allSuspectProfiles } from '@/lib/data';
import { SuspectProfile } from '@/lib/types';
import { SuspectCard } from '../suspects/suspect-card';
import { ScrollArea } from '../ui/scroll-area';
import { Checkbox } from '../ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { Separator } from '../ui/separator';


const initialCrimeReports = JSON.stringify(
  crimeReports.filter(r => r.caseId === 'CR-2024-001' || r.caseId === 'CR-2024-006'),
  null,
  2
);

export function AiAnalysisClient() {
  const [crimeReportsInput, setCrimeReportsInput] = useState(initialCrimeReports);
  const [selectedSuspectIds, setSelectedSuspectIds] = useState<string[]>(['SP-001']);
  const [suspectSearchTerm, setSuspectSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [result, setResult] = useState<AnalyzeCrimeProfilesOutput | null>(null);
  const [generatedReport, setGeneratedReport] = useState<GenerateAiAnalysisReportOutput | null>(null);
  const { toast } = useToast();

  const handleSuspectSelection = (profileId: string) => {
    setSelectedSuspectIds(prev =>
      prev.includes(profileId)
        ? prev.filter(id => id !== profileId)
        : [...prev, profileId]
    );
  };

  const handleAnalysis = async () => {
    setIsLoading(true);
    setResult(null);
    setGeneratedReport(null);

    const selectedProfiles = allSuspectProfiles.filter(p => selectedSuspectIds.includes(p.profileId));
    
    if (selectedProfiles.length === 0) {
        toast({
            title: 'No Suspects Selected',
            description: 'Please select at least one suspect profile to analyze.',
            variant: 'destructive',
        });
        setIsLoading(false);
        return;
    }

    try {
      const output = await analyzeCrimeProfiles({
        crimeReports: crimeReportsInput,
        suspectProfiles: JSON.stringify(selectedProfiles, null, 2),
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

  const handleGenerateReport = async () => {
    if (!result) return;
    setIsGeneratingReport(true);
    try {
      const reportOutput = await generateAiAnalysisReport({
        potentialConnections: result.potentialConnections,
        updatedSuspectProfiles: result.updatedSuspectProfiles,
      });
      setGeneratedReport(reportOutput);
    } catch (error) {
      console.error('Report generation failed:', error);
      toast({
        title: 'Report Generation Failed',
        description: 'An error occurred while generating the report. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGeneratingReport(false);
    }
  };
  
  let updatedProfiles: SuspectProfile[] = [];
  try {
      updatedProfiles = result?.updatedSuspectProfiles ? JSON.parse(result.updatedSuspectProfiles) : [];
  } catch (error) {
      console.error("Failed to parse updated suspect profiles", error);
  }

  const filteredSuspects = allSuspectProfiles.filter(profile =>
    profile.name.toLowerCase().includes(suspectSearchTerm.toLowerCase())
  );

  const report = generatedReport?.report;

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Crime Reports (JSON)</CardTitle>
            <CardDescription>Input the crime reports you want to analyze.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={crimeReportsInput}
              onChange={(e) => setCrimeReportsInput(e.target.value)}
              className="min-h-[400px] font-mono text-xs"
              placeholder="Paste crime reports JSON here..."
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Select Suspect Profiles</CardTitle>
            <CardDescription>Choose the suspect profiles for the AI to analyze.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search by name..."
                    className="pl-10"
                    value={suspectSearchTerm}
                    onChange={(e) => setSuspectSearchTerm(e.target.value)}
                />
            </div>
            <ScrollArea className="h-[340px] pr-4">
                <div className="space-y-4">
                    {filteredSuspects.map(profile => (
                        <div key={profile.profileId} className="flex items-center space-x-4 p-3 rounded-md border has-[:checked]:bg-muted/50 has-[:checked]:border-primary/50 transition-colors">
                             <Checkbox
                                id={profile.profileId}
                                checked={selectedSuspectIds.includes(profile.profileId)}
                                onCheckedChange={() => handleSuspectSelection(profile.profileId)}
                             />
                             <label htmlFor={profile.profileId} className="flex items-center gap-3 cursor-pointer flex-1">
                                <Avatar className="w-10 h-10 border">
                                    {profile.profilePictureUrl && <AvatarImage src={profile.profilePictureUrl} alt={profile.name} />}
                                    <AvatarFallback>
                                        <User className="w-5 h-5"/>
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{profile.name}</p>
                                    <p className="text-xs text-muted-foreground">{profile.profileId}</p>
                                </div>
                             </label>
                        </div>
                    ))}
                </div>
            </ScrollArea>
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
                     <Separator />
                    <div className="flex justify-center pt-2">
                        <Button onClick={handleGenerateReport} disabled={isGeneratingReport} size="lg" variant="secondary">
                            {isGeneratingReport ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <FileText className="mr-2 h-4 w-4" />
                            )}
                            Generate Investigative Report
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {isGeneratingReport && (
                <div className="text-center p-8">
                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                    <p className="mt-2 text-muted-foreground">AI is generating your report...</p>
                </div>
            )}
            
            {report && (
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">{report.title}</CardTitle>
                        <CardDescription>Generated on {new Date().toLocaleString()}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-lg mb-2 border-b pb-2">Summary</h3>
                            <p className="text-muted-foreground">{report.summary}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2 border-b pb-2">Key Findings</h3>
                            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                {report.keyFindings.map((finding, index) => <li key={index}>{finding}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-semibold text-lg mb-2 border-b pb-2">Recommendations</h3>
                            <ul className="list-decimal pl-5 space-y-2 text-muted-foreground">
                                {report.recommendations.map((rec, index) => <li key={index}>{rec}</li>)}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle>Updated Suspect Profiles</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    {updatedProfiles.map(profile => (
                       <SuspectCard key={profile.profileId} profile={profile} />
                    ))}
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
