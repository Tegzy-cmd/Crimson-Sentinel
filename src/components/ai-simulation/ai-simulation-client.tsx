
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Fingerprint, Shield, Users, MapPin, Calendar, GitNetwork, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>!@#$%^&*()_+-=[]{}|;:,./';
const generateRandomString = (length: number) => {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

const mockProfiles = [
    { id: 'CP-017', name: 'John Doe', match: true },
    { id: 'CP-082', name: 'Jane Smith', match: false },
    { id: 'Unknown ID: #X93', name: 'Unknown', match: false },
    { id: 'CP-101', name: 'Adekunle Gold', match: true },
    { id: 'CP-045', name: 'Fatima Aliyu', match: false },
];

const analysisStages = [
    'Initializing quantum analysis matrix...',
    'Decrypting blockchain ledger records...',
    'Cross-referencing geospatial data...',
    'Analyzing biometric & behavioral patterns...',
    'Calculating probability vectors...',
    'Finalizing suspect correlation matrix...'
];

export function AiSimulationClient() {
    const [progress, setProgress] = useState(0);
    const [stageIndex, setStageIndex] = useState(0);
    const [scannedProfileIndex, setScannedProfileIndex] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const [matrixCode, setMatrixCode] = useState<string[]>([]);

    useEffect(() => {
        const lines = Array.from({ length: 30 }, () => generateRandomString(100));
        setMatrixCode(lines);
    }, []);

    useEffect(() => {
        if (progress >= 100) {
            setTimeout(() => setIsComplete(true), 1000);
            return;
        }

        const progressInterval = setInterval(() => {
            setProgress(prev => Math.min(prev + 0.5, 100));
        }, 80);

        return () => clearInterval(progressInterval);
    }, [progress]);

    useEffect(() => {
        const stageInterval = setInterval(() => {
            setStageIndex(prev => (prev + 1) % analysisStages.length);
        }, 2000);
        return () => clearInterval(stageInterval);
    }, []);

     useEffect(() => {
        const profileScanInterval = setInterval(() => {
            setScannedProfileIndex(prev => (prev + 1) % mockProfiles.length);
        }, 1500);
        return () => clearInterval(profileScanInterval);
    }, []);


    return (
        <div className="relative w-full h-[85vh] bg-cyber-dark text-cyber-green font-mono flex flex-col items-center justify-center p-4 sm:p-8 select-none overflow-hidden rounded-lg border border-primary/20">
            {/* Background Matrix */}
            <div className="absolute inset-0 opacity-10 overflow-hidden">
                {matrixCode.map((line, i) => (
                    <p key={i} className="text-xs whitespace-nowrap">{line}</p>
                ))}
            </div>
            
            <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-cyber-dark/50 to-cyber-dark z-0"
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
                        {/* Header */}
                        <div className="text-center mb-6">
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-widest text-shadow">AI ANALYSIS IN PROGRESS</h1>
                            <p className="text-primary/80">Matching citizens against active crime report...</p>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                           {/* Left: Case Info */}
                            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}>
                                <Card className="bg-primary/5 border border-primary/20 p-4 space-y-3 h-full">
                                    <h3 className="font-bold text-lg text-primary flex items-center gap-2"><Shield /> Case Report</h3>
                                    <p><span className="text-primary/70">ID:</span> C-402</p>
                                    <p><span className="text-primary/70">Crime:</span> Armed Robbery</p>
                                    <p><span className="text-primary/70">Location:</span> Downtown</p>
                                    <p><span className="text-primary/70">Date:</span> {new Date().toLocaleDateString()}</p>
                                </Card>
                            </motion.div>

                            {/* Center: Radar & Profile Scan */}
                            <div className="space-y-4">
                               <motion.div 
                                    className="relative aspect-square w-full flex items-center justify-center"
                                    initial={{ opacity: 0, scale: 0.8 }} 
                                    animate={{ opacity: 1, scale: 1, transition: { delay: 0.4 } }}
                                >
                                    <GitNetwork className="h-16 w-16 text-primary/30" />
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
                                            <h4 className="font-bold">{mockProfiles[scannedProfileIndex].name}</h4>
                                            <p className="text-xs text-primary/70">{mockProfiles[scannedProfileIndex].id}</p>
                                        </motion.div>
                                    </AnimatePresence>
                               </motion.div>
                            </div>

                            {/* Right: Scanning Profiles */}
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
                                            <p className="text-lg font-semibold">{mockProfiles[scannedProfileIndex].name}</p>
                                            <p className="text-sm"><span className="text-primary/70">ID:</span> {mockProfiles[scannedProfileIndex].id}</p>
                                            <div className="text-xs space-y-1 mt-2 text-muted-foreground">
                                                <p className="flex items-center gap-2"><Fingerprint className="h-3 w-3"/> Biometric Hash: ...{generateRandomString(12)}</p>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </Card>
                            </motion.div>
                        </div>
                        
                        {/* Progress Bar */}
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
                            <div className="relative w-full h-2 bg-cyber-green/10 border border-cyber-green/20 overflow-hidden">
                                <motion.div
                                    className="absolute top-0 left-0 h-full bg-cyber-green"
                                    style={{ boxShadow: '0 0 5px #00FF9C, 0 0 10px #00FF9C' }}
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
                            className="p-8 rounded-lg border-2 border-cyber-green bg-cyber-green/10"
                            animate={{
                                boxShadow: ['0 0 0px hsl(var(--primary))', '0 0 30px hsl(var(--primary))', '0 0 5px hsl(var(--primary))'],
                            }}
                            transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
                        >
                            <CheckCircle className="h-16 w-16 mx-auto text-cyber-green mb-4" />
                            <h2 className="text-3xl font-bold tracking-widest text-shadow mb-2">ANALYSIS COMPLETE</h2>
                            <p className="text-xl text-white bg-primary/80 px-4 py-1 rounded">2 Possible Matches Flagged for Review</p>

                            <div className="mt-6 text-left space-y-2">
                                {mockProfiles.filter(p => p.match).map(p => (
                                    <p key={p.id} className="text-lg"><span className="text-primary/80">{p.id}:</span> {p.name}</p>
                                ))}
                            </div>
                        </motion.div>

                    </motion.div>
                )}
            </AnimatePresence>

             <style jsx>{`
                .text-shadow {
                    text-shadow: 0 0 3px #00FF9C, 0 0 5px #00FF9C;
                }
            `}</style>
        </div>
    );
}
