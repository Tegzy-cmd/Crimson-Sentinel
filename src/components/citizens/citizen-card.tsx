
'use client';

import { CitizenProfile, BehavioralAnalysisOutput } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { User, Fingerprint, BrainCircuit } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import { useState } from 'react';
import { generateBehavioralAnalysis } from '@/ai/flows/generate-behavioral-analysis';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { GeneratingAnalysisAnimation } from './generating-analysis-animation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { checkRole } from '@/lib/roles';

type CitizenCardProps = {
    profile: CitizenProfile;
}

export function CitizenCard({ profile }: CitizenCardProps) {
    const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
    const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<BehavioralAnalysisOutput | null>(null);
    const { toast } = useToast();
    const { role } = useAuth();
    
    const canAnalyze = checkRole(role, ['Administrator', 'Investigator', 'Command']);
    
    const formatCurrency = (value?: number) => {
        if (value === undefined) return 'N/A';
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(value);
    }

    const handleAnalyzeBehavior = async () => {
        setIsAnalysisOpen(true);
        if (analysisResult) return; // Don't re-fetch if we already have it

        setIsLoadingAnalysis(true);
        setTimeout(async () => {
            try {
                const result = await generateBehavioralAnalysis(profile);
                setAnalysisResult(result);
            } catch (error) {
                console.error("Behavioral analysis failed:", error);
                toast({
                    title: 'Analysis Failed',
                    description: 'Could not generate behavioral analysis for this citizen.',
                    variant: 'destructive'
                });
                setIsAnalysisOpen(false); // Close dialog on error
            } finally {
                setIsLoadingAnalysis(false);
            }
        }, 3000); // Simulate analysis time
    }

    return (
        <>
        <Card className="flex flex-col">
            <CardHeader className="flex-row items-start gap-4 space-y-0">
                 <Avatar className="w-20 h-20 border self-start">
                    {profile.profilePictureUrl && <AvatarImage src={profile.profilePictureUrl} alt={profile.name} />}
                    <AvatarFallback>
                        <User className="w-8 h-8"/>
                    </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <CardTitle className="text-xl font-heading">{profile.name}</CardTitle>
                    <CardDescription>Profile ID: {profile.profileId}</CardDescription>
                    <div className="mt-2 text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                        <span>{profile.age} years</span>
                        <span>{profile.gender}</span>
                        {profile.height && <span>{profile.height} cm</span>}
                        {profile.weight && <span>{profile.weight} kg</span>}
                        {profile.skinTone && <span>{profile.skinTone}</span>}
                    </div>
                </div>
                {profile.biometrics && (
                    <div className="text-center p-2 rounded-lg bg-muted self-start">
                        <Fingerprint className="h-8 w-8 text-primary mx-auto"/>
                        <p className="text-xs text-muted-foreground mt-1 font-semibold">Biometrics</p>
                    </div>
                )}
            </CardHeader>
            <CardContent className="space-y-4 text-sm flex-1 flex flex-col">
                 {canAnalyze && (
                    <Button variant="outline" size="sm" onClick={handleAnalyzeBehavior}>
                        <BrainCircuit className="mr-2 h-4 w-4" />
                        Behavior Analysis
                    </Button>
                 )}

                <div className="space-y-2">
                    <div>
                        <p className="font-semibold text-xs text-muted-foreground">Distinguishing Features</p>
                        <p>{profile.distinguishingFeatures}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-xs text-muted-foreground">Last Known Residence</p>
                        <p>{profile.lastKnownResidence}</p>
                    </div>
                    {profile.nextOfKin && <div>
                        <p className="font-semibold text-xs text-muted-foreground">Next of Kin</p>
                        <p>{profile.nextOfKin}</p>
                    </div>}
                </div>
                
                <Separator />

                 {profile.biometrics && (
                    <div className="p-3 rounded-md bg-muted/50 font-mono text-xs">
                        <h4 className="font-semibold mb-2 text-sm font-sans">Biometric Data</h4>
                        <div className="space-y-1 text-muted-foreground break-words">
                            {profile.biometrics.fingerprintHash && <p><strong>Fingerprint:</strong> {profile.biometrics.fingerprintHash}</p>}
                            {profile.biometrics.retinalScanHash && <p><strong>Retina:</strong> {profile.biometrics.retinalScanHash}</p>}
                            {profile.biometrics.dnaSignature && <p><strong>DNA:</strong> {profile.biometrics.dnaSignature}</p>}
                        </div>
                    </div>
                )}

                <div>
                    <h4 className="font-semibold mb-2">Previous Offenses</h4>
                    <div className="space-y-2">
                        {profile.previousOffenses && profile.previousOffenses.length > 0 ? profile.previousOffenses.map((offense, index) => (
                            <div key={index} className='flex justify-between items-center text-xs'>
                                <span>{offense.offense} ({offense.caseId})</span>
                                <Badge variant="secondary">{new Date(offense.date).toLocaleDateString()}</Badge>
                            </div>
                        )) : (
                            <p className="text-muted-foreground text-xs">No previous offenses recorded.</p>
                        )}
                    </div>
                </div>
                
                <Separator />
                
                <div className="grid grid-cols-2 gap-4">
                     <div>
                        <h4 className="font-semibold mb-2">Known Associates</h4>
                        {profile.knownAssociates && profile.knownAssociates.length > 0 ? (
                            <ul className="list-disc list-inside text-muted-foreground">
                                {profile.knownAssociates.map(associate => <li key={associate}>{associate}</li>)}
                            </ul>
                        ): (
                            <p className="text-muted-foreground">None listed.</p>
                        )}
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Family/Relationships</h4>
                        {profile.family && profile.family.length > 0 && <ul className="list-disc list-inside text-muted-foreground">{profile.family.map(f => <li key={f}>{f}</li>)}</ul>}
                        {profile.relationships && profile.relationships.length > 0 && <ul className="list-disc list-inside text-muted-foreground">{profile.relationships.map(r => <li key={r}>{r}</li>)}</ul>}
                        {(!profile.family || profile.family.length === 0) && (!profile.relationships || profile.relationships.length === 0) && <p className="text-muted-foreground">None listed.</p>}
                    </div>
                </div>

                <div className="pt-2 mt-auto">
                    <Separator className="mb-2" />
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <h4 className="font-semibold text-xs text-muted-foreground">Est. Net Worth</h4>
                            <p className="font-semibold text-primary">{formatCurrency(profile.estimatedNetWorth)}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-xs text-muted-foreground">Known Assets</h4>
                            {profile.knownAssets && profile.knownAssets.length > 0 ? (
                                <ul className="text-xs list-disc list-inside text-muted-foreground">
                                    {profile.knownAssets.map(asset => <li key={asset}>{asset}</li>)}
                                </ul>
                            ) : (<p className="text-xs text-muted-foreground">None</p>)}
                        </div>
                    </div>
                </div>

            </CardContent>
        </Card>

        <Dialog open={isAnalysisOpen} onOpenChange={setIsAnalysisOpen}>
            <DialogContent className={cn("sm:max-w-lg min-h-[400px] flex flex-col", isLoadingAnalysis && "bg-cyber-dark p-0 border-0")}>
                 <AnimatePresence>
                    {isLoadingAnalysis ? (
                        <>
                            <DialogTitle className="sr-only">Generating Analysis</DialogTitle>
                            <GeneratingAnalysisAnimation />
                        </>
                    ) : analysisResult ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="flex flex-col h-full"
                        >
                            <DialogHeader className="px-6 pt-6">
                                <DialogTitle className="font-heading text-xl">Behavioral Analysis: {profile.name}</DialogTitle>
                                <DialogDescription>AI-generated psychological and behavioral profile.</DialogDescription>
                            </DialogHeader>
                            <div className="py-4 space-y-6 max-h-[60vh] overflow-y-auto pr-4 pl-6">
                                <div>
                                    <h4 className="font-semibold mb-2">Personality Traits</h4>
                                    <p className="text-sm text-muted-foreground">{analysisResult.personalityTraits}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-2">Modus Operandi (M.O.)</h4>
                                    <p className="text-sm text-muted-foreground">{analysisResult.modusOperandi}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-2">Potential Risk Assessment</h4>
                                    <p className="text-sm text-muted-foreground">{analysisResult.potentialRiskAssessment}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-2">Social Network Analysis</h4>
                                    <p className="text-sm text-muted-foreground">{analysisResult.socialNetworkAnalysis}</p>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                         <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                            <DialogHeader>
                                <DialogTitle>Analysis Not Available</DialogTitle>
                            </DialogHeader>
                            <p className="mt-4">No analysis available. Please try again.</p>
                         </div>
                    )}
                 </AnimatePresence>
            </DialogContent>
        </Dialog>
        </>
    );
}
