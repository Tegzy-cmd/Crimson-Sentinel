
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { cn } from "@/lib/utils";

type BlockchainIntegrityWidgetProps = {
    blocksVerified: number;
    hashMismatch: number;
    ledgerSize: number;
    isAlert: boolean;
};

const blockVariants = {
    initial: { opacity: 0 },
    animate: (i: number) => ({
        opacity: [0, 1, 0],
        transition: {
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.1,
        }
    })
};

export function BlockchainIntegrityWidget({ blocksVerified, hashMismatch, ledgerSize, isAlert }: BlockchainIntegrityWidgetProps) {

    return (
        <Card className="relative bg-card/80 backdrop-blur-sm border-primary/20 overflow-hidden font-mono">
             <div className="absolute top-0 left-0 w-full h-14 flex items-center space-x-1 p-2">
                {[...Array(20)].map((_, i) => (
                    <motion.div 
                        key={i} 
                        className={cn("h-full w-4 rounded-sm bg-primary/30", isAlert && "bg-destructive/30")}
                        variants={blockVariants}
                        initial="initial"
                        animate="animate"
                        custom={i}
                    />
                ))}
             </div>

            <CardHeader className="relative flex flex-row items-center justify-between pb-2 z-10">
                <CardTitle className="text-lg font-heading flex items-center gap-2">
                    <ShieldCheck className="text-primary" />
                    Blockchain Integrity
                </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10 pt-10">
                {isAlert && (
                    <motion.div
                        className="absolute inset-x-0 top-0 z-20 flex items-center justify-center gap-2 bg-destructive/80 p-2 text-destructive-foreground"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <AlertTriangle className="h-5 w-5" />
                        <span className="font-bold font-heading">INTEGRITY ALERT</span>
                    </motion.div>
                )}
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground">Blocks Verified</p>
                        <motion.p 
                            className={cn("text-3xl font-bold text-primary", isAlert && "text-destructive")}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            {blocksVerified}%
                        </motion.p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground">Hash Mismatch</p>
                         <motion.p 
                            className={cn("text-3xl font-bold text-primary", isAlert && "text-destructive")}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            {hashMismatch}
                        </motion.p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground">Ledger Size</p>
                         <motion.p 
                            className="text-3xl font-bold text-primary"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                         >
                            {ledgerSize.toFixed(2)} <span className="text-xl">MB</span>
                        </motion.p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
