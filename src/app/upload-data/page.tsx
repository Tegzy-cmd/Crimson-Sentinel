
'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { addCrimeReport, addCitizenProfile } from '@/firebase/service';
import { crimeReports, citizenProfiles } from '@/lib/temp-data';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export default function UploadDataPage() {
  const [loadingReports, setLoadingReports] = useState(false);
  const [loadingProfiles, setLoadingProfiles] = useState(false);
  const { toast } = useToast();

  const handleUploadCrimeReports = async () => {
    setLoadingReports(true);
    try {
      for (const report of crimeReports) {
        // The service function expects a slightly different type, so we adapt it
        const reportData = {
            ...report,
            crimeType: report.crimeType as string, // Cast to string
        };
        await addCrimeReport(reportData);
      }
      toast({
        title: 'Success',
        description: `${crimeReports.length} crime reports have been uploaded to Firestore.`,
      });
    } catch (error) {
      console.error('Error uploading crime reports:', error);
      toast({
        title: 'Error',
        description: 'Failed to upload crime reports.',
        variant: 'destructive',
      });
    } finally {
      setLoadingReports(false);
    }
  };

  const handleUploadCitizenProfiles = async () => {
    setLoadingProfiles(true);
    try {
      for (const profile of citizenProfiles) {
        await addCitizenProfile(profile);
      }
      toast({
        title: 'Success',
        description: `${citizenProfiles.length} citizen profiles have been uploaded to Firestore.`,
      });
    } catch (error) {
      console.error('Error uploading citizen profiles:', error);
      toast({
        title: 'Error',
        description: 'Failed to upload citizen profiles.',
        variant: 'destructive',
      });
    } finally {
      setLoadingProfiles(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl py-12">
        <Card>
            <CardHeader>
                <CardTitle className="font-heading text-2xl">Database Seeder</CardTitle>
                <CardDescription>
                    Use this utility to populate your Firestore database with the initial sample data. 
                    Click the buttons below to upload the data sets. You should only need to do this once.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Card className="p-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold">Crime Reports</h3>
                            <p className="text-sm text-muted-foreground">{crimeReports.length} records</p>
                        </div>
                        <Button onClick={handleUploadCrimeReports} disabled={loadingReports}>
                            {loadingReports && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Upload Reports
                        </Button>
                    </div>
                </Card>
                 <Card className="p-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold">Citizen Profiles</h3>
                            <p className="text-sm text-muted-foreground">{citizenProfiles.length} records</p>
                        </div>
                        <Button onClick={handleUploadCitizenProfiles} disabled={loadingProfiles}>
                            {loadingProfiles && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Upload Profiles
                        </Button>
                    </div>
                </Card>
            </CardContent>
        </Card>
    </div>
  );
}
