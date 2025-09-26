
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Fingerprint, Shield, Users, Network } from 'lucide-react';
import { Card } from '../ui/card';
import type { CitizenProfile } from '@/lib/types';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>!@#$%^&*()_+-=[]{}|;:,./';
const generateRandomString = (length: number) => {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

const analysisStages = [
    'Initializing quantum analysis matrix...',
    'Decrypting blockchain ledger records...',
    'Cross-referencing geospatial data...',
    'Analyzing biometric & behavioral patterns...',
    'Calculating probability vectors...',
    'Finalizing suspect correlation matrix...'
];

type AiAnalysisSimulationProps = {
    onComplete: () => void;
    crimeReportsCount: number;
    citizenProfilesCount: number;
    selectedProfiles: CitizenProfile[];
}

export function AiAnalysisSimulation({ onComplete, crimeReportsCount, citizenProfilesCount, selectedProfiles }: AiAnalysisSimulationProps) {
    const [progress, setProgress] = useState(0);
    const [stageIndex, setStageIndex] = useState(0);
    const [scannedProfileIndex, setScannedProfileIndex] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const [matrixCode, setMatrixCode] = useState<string[]>([]);

    const profilesToScan = selectedProfiles.length > 0 ? selectedProfiles : [{ profileId: 'N/A', name: 'No profiles selected' }];

    useEffect(() => {
        const lines = Array.from({ length: 30 }, () => generateRandomString(100));
        setMatrixCode(lines);
    }, []);

    useEffect(() => {
        if (progress >= 100) {
            setTimeout(() => {
                setIsComplete(true);
                setTimeout(onComplete, 1500); // Wait a bit before calling onComplete
            }, 500);
            return;
        }

        const progressInterval = setInterval(() => {
            setProgress(prev => Math.min(prev + 0.5, 100));
        }, 50); // Total duration ~10s

        return () => clearInterval(progressInterval);
    }, [progress, onComplete]);

    useEffect(() => {
        const stageInterval = setInterval(() => {
            setStageIndex(prev => (prev + 1) % analysisStages.length);
        }, 1800);
        return () => clearInterval(stageInterval);
    }, []);

     useEffect(() => {
        if (profilesToScan.length === 0) return;
        const profileScanInterval = setInterval(() => {
            setScannedProfileIndex(prev => (prev + 1) % profilesToScan.length);
        }, 1500);
        return () => clearInterval(profileScanInterval);
    }, [profilesToScan.length]);


    return (
        <div className="relative w-full h-[85vh] bg-background text-primary font-mono flex flex-col items-center justify-center p-4 sm:p-8 select-none overflow-hidden rounded-lg border border-primary/20">
            <div className="absolute inset-0 opacity-10 overflow-hidden">
                {matrixCode.map((line, i) => (
                    <p key={i} className="text-xs whitespace-nowrap">{line}</p>
                ))}
            </div>
            
            <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background z-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            />

            <AnimatePresence>
                {!isComplete && (
                    <motion.div
                        key="analysis"
                        className="z-10 w-full max-w-4xl"
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.5 } }}
                    >
                        <div className="text-center mb-6">
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-widest text-shadow">AI ANALYSIS IN PROGRESS</h1>
                            <p className="text-primary/80">Matching {citizenProfilesCount} profiles against {crimeReportsCount} crime reports...</p>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                           <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}>
                                <Card className="bg-primary/5 border border-primary/20 p-4 space-y-3 h-full">
                                    <h3 className="font-bold text-lg text-primary flex items-center gap-2"><Shield /> Input Data</h3>
                                    <p><span className="text-primary/70">Crime Reports:</span> {crimeReportsCount}</p>
                                    <p><span className="text-primary/70">Citizen Profiles:</span> {citizenProfilesCount}</p>
                                    <p><span className="text-primary/70">Ledger Status:</span> Connected</p>
                                </Card>
                            </motion.div>

                            <div className="space-y-4">
                               <motion.div 
                                    className="relative aspect-square w-full flex items-center justify-center"
                                    initial={{ opacity: 0, scale: 0.8 }} 
                                    animate={{ opacity: 1, scale: 1, transition: { delay: 0.4 } }}
                                >
                                    <Network className="h-16 w-16 text-primary/30" />
                                    {[...Array(3)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute rounded-full border-2 border-primary/40"
                                            animate={{
                                                scale: [1, 1.5, 1],
                                                opacity: [0.5, 0, 0.5],
                                            }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                delay: i * 1,
                                            }}
                                            style={{
                                                width: `${(i + 1) * 30}%`,
                                                height: `${(i + 1) * 30}%`,
                                            }}
                                        />
                                    ))}
                                     <AnimatePresence mode="wait">
                                        <motion.div
                                            key={scannedProfileIndex}
                                            className="absolute inset-0 flex flex-col items-center justify-center text-center"
                                            initial={{ opacity: 0, scale: 0.7 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.7 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Users className="h-12 w-12 mb-2" />
                                            <h4 className="font-bold">{profilesToScan[scannedProfileIndex]?.name}</h4>
                                            <p className="text-xs text-primary/70">{profilesToScan[scannedProfileIndex]?.profileId}</p>
                                        </motion.div>
                                    </AnimatePresence>
                               </motion.div>
                            </div>

                            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0, transition: { delay: 0.6 } }}>
                                <Card className="bg-primary/5 border border-primary/20 p-4 space-y-3 h-full">
                                   <h3 className="font-bold text-lg text-primary flex items-center gap-2"><Users /> Scanning Profiles</h3>
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={scannedProfileIndex}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <p className="text-lg font-semibold">{profilesToScan[scannedProfileIndex]?.name}</p>
                                            <p className="text-sm"><span className="text-primary/70">ID:</span> {profilesToScan[scannedProfileIndex]?.profileId}</p>
                                            <div className="text-xs space-y-1 mt-2 text-muted-foreground">
                                                <p className="flex items-center gap-2"><Fingerprint className="h-3 w-3"/> Biometric Hash: ...{generateRandomString(12)}</p>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </Card>
                            </motion.div>
                        </div>
                        
                        <div className="w-full mt-8">
                             <AnimatePresence mode="wait">
                                <motion.p 
                                    key={stageIndex}
                                    className="text-center mb-2 text-sm"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    {analysisStages[stageIndex]}
                                </motion.p>
                            </AnimatePresence>
                            <div className="relative w-full h-2 bg-primary/10 border border-primary/20 overflow-hidden">
                                <motion.div
                                    className="absolute top-0 left-0 h-full bg-primary"
                                    style={{ boxShadow: '0 0 5px hsl(var(--primary)), 0 0 10px hsl(var(--primary))' }}
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.1, ease: 'linear' }}
                                />
                            </div>
                             <p className="text-center mt-2 text-xl font-bold">{Math.round(progress)}%</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isComplete && (
                    <motion.div
                        key="results"
                        className="z-10 text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100, delay: 0.2 } }}
                    >
                        <motion.div
                            className="p-8 rounded-lg border-2 border-primary bg-primary/10"
                            animate={{
                                boxShadow: ['0 0 0px hsl(var(--primary))', '0 0 30px hsl(var(--primary))', '0 0 5px hsl(var(--primary))'],
                            }}
                            transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
                        >
                            <CheckCircle className="h-16 w-16 mx-auto text-primary mb-4" />
                            <h2 className="text-3xl font-bold tracking-widest text-shadow mb-2">ANALYSIS COMPLETE</h2>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

             <style jsx>{`
                .text-shadow {
                    text-shadow: 0 0 3px hsl(var(--primary)), 0 0 5px hsl(var(--primary));
                }
            `}</style>
        </div>
    );
}

    