'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useFirebase } from '@/firebase/provider';
import { collection, writeBatch, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { citizenProfiles, crimeReports } from '@/lib/temp-data';
import { Loader2, UploadCloud } from 'lucide-react';
import Link from 'next/link';

export default function UploadDataPage() {
    const { firestore } = useFirebase();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [isDone, setIsDone] = useState(false);

    const handleUpload = async () => {
        setIsLoading(true);
        try {
            const batch = writeBatch(firestore);

            // Upload citizen profiles
            const profilesCollection = collection(firestore, 'citizen-profiles');
            citizenProfiles.forEach(profile => {
                const docRef = doc(profilesCollection, profile.profileId);
                batch.set(docRef, profile);
            });

            // Upload crime reports
            const reportsCollection = collection(firestore, 'crime-reports');
            crimeReports.forEach(report => {
                const docRef = doc(reportsCollection, report.caseId);
                batch.set(docRef, report);
            });

            await batch.commit();

            toast({
                title: 'Upload Successful',
                description: 'The mock data has been uploaded to your Firestore database.',
            });
            setIsDone(true);
        } catch (error) {
            console.error('Error uploading data:', error);
            toast({
                title: 'Upload Failed',
                description: 'An error occurred while uploading data. Check the console for details.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4">
             <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle>Upload Mock Data to Firestore</CardTitle>
                    <CardDescription>
                        Click the button below to populate your Firestore database with the initial set of citizen profiles and crime reports. This is a one-time action.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isDone ? (
                        <div className="text-center text-green-500 font-semibold">
                            Data has been successfully uploaded!
                        </div>
                    ) : (
                         <p className="text-sm text-muted-foreground">
                            This will create two collections: `citizen-profiles` ({citizenProfiles.length} documents) and `crime-reports` ({crimeReports.length} documents). If documents with the same IDs exist, they will be overwritten.
                        </p>
                    )}
                </CardContent>
                <CardFooter className="flex-col gap-4">
                    <Button onClick={handleUpload} disabled={isLoading || isDone} className="w-full">
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
                        Upload Data
                    </Button>
                    {isDone && (
                        <Button variant="secondary" asChild className="w-full">
                            <Link href="/dashboard">Go to Dashboard</Link>
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </main>
    )
}
