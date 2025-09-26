
'use client';

import { useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { analyzeCrimeProfiles } from '@/ai/flows/analyze-crime-profiles-with-ai';
import { generateAiAnalysisReport } from '@/ai/flows/generate-ai-analysis-report';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, User, Search, FileText, File as FileIcon } from 'lucide-react';
import { getCitizenProfiles, getCrimeReports, addInvestigativeReport } from '@/firebase/service';
import type { CitizenProfile, CrimeReport, AnalyzeCrimeProfilesOutput, GenerateAiAnalysisReportOutput, InvestigativeReport } from '@/lib/types';
import { CitizenCard } from '../citizens/citizen-card';
import { ScrollArea } from '../ui/scroll-area';
import { Checkbox } from '../ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { AiAnalysisSimulation } from './ai-analysis-simulation';

export function AiAnalysisClient() {
  const [allCrimeReports, setAllCrimeReports] = useState<CrimeReport[]>([]);
  const [allCitizenProfiles, setAllCitizenProfiles] = useState<CitizenProfile[]>([]);
  const [initialDataLoading, setInitialDataLoading] = useState(true);

  const [selectedCrimeReportIds, setSelectedCrimeReportIds] = useState<string[]>(['CR-2024-001', 'CR-2024-006']);
  const [crimeReportSearchTerm, setCrimeReportSearchTerm] = useState('');
  const [selectedCitizenIds, setSelectedCitizenIds] = useState<string[]>(['CP-001']);
  const [citizenSearchTerm, setCitizenSearchTerm] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [result, setResult] = useState<AnalyzeCrimeProfilesOutput | null>(null);
  const [generatedReport, setGeneratedReport] = useState<GenerateAiAnalysisReportOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchData() {
      try {
        const [reports, profiles] = await Promise.all([
            getCrimeReports(),
            getCitizenProfiles()
        ]);
        setAllCrimeReports(reports);
        setAllCitizenProfiles(profiles);

      } catch (error) {
        toast({
          title: "Failed to load data",
          description: "Could not fetch initial data from Firestore. Please check your connection and permissions.",
          variant: "destructive",
        });
      } finally {
        setInitialDataLoading(false);
      }
    }
    fetchData();
  }, [toast]);

  const handleCrimeReportSelection = (caseId: string) => {
    setSelectedCrimeReportIds(prev =>
      prev.includes(caseId)
        ? prev.filter(id => id !== caseId)
        : [...prev, caseId]
    );
  };

  const handleCitizenSelection = (profileId: string) => {
    setSelectedCitizenIds(prev =>
      prev.includes(profileId)
        ? prev.filter(id => id !== profileId)
        : [...prev, profileId]
    );
  };

  const selectedProfilesForAnalysis = allCitizenProfiles.filter(p => selectedCitizenIds.includes(p.profileId));
  const selectedReportsForAnalysis = allCrimeReports.filter(r => selectedCrimeReportIds.includes(r.caseId));

  const handleAnalysis = async () => {
    setIsLoading(true);
    setResult(null);
    setGeneratedReport(null);

    if (selectedProfilesForAnalysis.length === 0 || selectedReportsForAnalysis.length === 0) {
        toast({
            title: 'Insufficient Input',
            description: 'Please select at least one crime report and one citizen profile to analyze.',
            variant: 'destructive',
        });
        setIsLoading(false);
        return;
    }

    try {
      const output = await analyzeCrimeProfiles({
        crimeReports: JSON.stringify(selectedReportsForAnalysis, null, 2),
        suspectProfiles: JSON.stringify(selectedProfilesForAnalysis, null, 2),
      });
      setResult(output);
    } catch (error) {
      console.error('AI analysis failed:', error);
      toast({
        title: 'Analysis Failed',
        description: 'An error occurred while analyzing the data. Please try again.',
        variant: 'destructive',
      });
    }
    // Simulation will handle setting isLoading to false via the onComplete callback
  };

  const onSimulationComplete = useCallback(() => {
      setIsLoading(false);
  }, []);

  const handleGenerateReport = async () => {
    if (!result) return;
    setIsGeneratingReport(true);
    try {
      const reportOutput = await generateAiAnalysisReport({
        potentialConnections: result.potentialConnections,
        updatedSuspectProfiles: result.updatedSuspectProfiles,
      });
      setGeneratedReport(reportOutput);
      
      const reportId = `IR-${Date.now()}`;
      const newReport: InvestigativeReport = {
        reportId,
        generatedAt: new Date().toISOString(),
        title: reportOutput.report.title,
        summary: reportOutput.report.summary,
        keyFindings: reportOutput.report.keyFindings,
        recommendations: reportOutput.report.recommendations,
        sourceConnections: result.potentialConnections,
        sourceProfiles: result.updatedSuspectProfiles,
      };

      await addInvestigativeReport(newReport);

      toast({
        title: "Report Generated and Saved",
        description: `Investigative Report ${reportId} has been saved to the database.`,
      });

    } catch (error) {
      console.error('Report generation failed:', error);
      toast({
        title: 'Report Generation Failed',
        description: 'An error occurred while generating or saving the report. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGeneratingReport(false);
    }
  };
  
  let updatedProfiles: CitizenProfile[] = [];
  try {
      updatedProfiles = result?.updatedSuspectProfiles ? JSON.parse(result.updatedSuspectProfiles) : [];
  } catch (error) {
      console.error("Failed to parse updated citizen profiles", error);
  }

  const filteredCrimeReports = allCrimeReports.filter(report =>
    report.caseId.toLowerCase().includes(crimeReportSearchTerm.toLowerCase()) ||
    report.crimeType.toLowerCase().includes(crimeReportSearchTerm.toLowerCase()) ||
    report.location.toLowerCase().includes(crimeReportSearchTerm.toLowerCase())
  );

  const filteredCitizens = allCitizenProfiles.filter(profile =>
    profile.name.toLowerCase().includes(citizenSearchTerm.toLowerCase())
  );

  const report = generatedReport?.report;

  if (initialDataLoading) {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">Loading initial data from database...</p>
        </div>
    );
  }

  if (isLoading) {
    return (
        <AiAnalysisSimulation
            onComplete={onSimulationComplete}
            crimeReportsCount={selectedCrimeReportIds.length}
            citizenProfilesCount={selectedCitizenIds.length}
            selectedProfiles={selectedProfilesForAnalysis}
        />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Select Crime Reports</CardTitle>
            <CardDescription>Choose the reports for the AI to analyze.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search by case ID, type, location..."
                    className="pl-10"
                    value={crimeReportSearchTerm}
                    onChange={(e) => setCrimeReportSearchTerm(e.target.value)}
                />
            </div>
            <ScrollArea className="h-[340px] pr-4">
                <div className="space-y-4">
                    {filteredCrimeReports.map(report => (
                        <div key={report.caseId} className="flex items-center space-x-4 p-3 rounded-md border has-[:checked]:bg-muted/50 has-[:checked]:border-primary/50 transition-colors">
                            <Checkbox
                                id={report.caseId}
                                checked={selectedCrimeReportIds.includes(report.caseId)}
                                onCheckedChange={() => handleCrimeReportSelection(report.caseId)}
                            />
                            <label htmlFor={report.caseId} className="flex items-center gap-3 cursor-pointer flex-1">
                                <FileIcon className="w-8 h-8 text-muted-foreground"/>
                                <div>
                                    <p className="font-semibold">{report.caseId} - <span className="font-normal">{report.crimeType}</span></p>
                                    <p className="text-xs text-muted-foreground">{report.location}</p>
                                </div>
                                <Badge variant="secondary" className="ml-auto">{report.status}</Badge>
                            </label>
                        </div>
                    ))}
                </div>
            </ScrollArea>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Select Citizen Profiles</CardTitle>
            <CardDescription>Choose the citizen profiles for the AI to analyze.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search by name..."
                    className="pl-10"
                    value={citizenSearchTerm}
                    onChange={(e) => setCitizenSearchTerm(e.target.value)}
                />
            </div>
            <ScrollArea className="h-[340px] pr-4">
                <div className="space-y-4">
                    {filteredCitizens.map(profile => (
                        <div key={profile.profileId} className="flex items-center space-x-4 p-3 rounded-md border has-[:checked]:bg-muted/50 has-[:checked]:border-primary/50 transition-colors">
                             <Checkbox
                                id={profile.profileId}
                                checked={selectedCitizenIds.includes(profile.profileId)}
                                onCheckedChange={() => handleCitizenSelection(profile.profileId)}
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

      {result && (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading">AI Analysis Results</CardTitle>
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
                        <CardTitle className="font-heading text-xl">{report.title}</CardTitle>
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
                    <CardTitle>Updated Citizen Profiles</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    {updatedProfiles.map(profile => (
                       <CitizenCard key={profile.profileId} profile={profile} />
                    ))}
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}

    

    