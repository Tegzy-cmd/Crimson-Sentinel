
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ShieldCheck } from 'lucide-react';

const messages = [
    'ENCRYPTING POLICY CONFIGURATION...',
    'GENERATING CONFIGURATION HASH...',
    'CREATING BLOCKCHAIN TRANSACTION...',
    'AWAITING LEDGER CONFIRMATION...',
    'COMMITTING IMMUTABLE RECORD...',
];

const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
const generateRandomString = (length: number) => {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};


export function CommittingPolicyAnimation() {
  const [progress, setProgress] = useState(0);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [hash, setHash] = useState(generateRandomString(64));
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsComplete(true);
          return 100;
        }
        return prev + 1;
      });
    }, 95); // ~10 seconds total

    const messageInterval = setInterval(() => {
        setCurrentMessageIndex(prev => (prev + 1) % messages.length);
    }, 2000);

     const hashInterval = setInterval(() => {
        setHash(generateRandomString(64));
    }, 100);


    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      clearInterval(hashInterval);
    };
  }, []);

  return (
    <div className="w-full h-[80vh] bg-background text-primary font-mono flex flex-col items-center justify-center p-8 select-none">
      <AnimatePresence>
        {!isComplete ? (
            <motion.div
                key="committing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full max-w-2xl space-y-8 text-center"
            >
                <div className="font-bold text-lg tracking-wider h-6 overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentMessageIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.2 }}
                            className="text-shadow"
                        >
                        {messages[currentMessageIndex]}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="relative w-full h-2 bg-primary/10 border border-primary/20 overflow-hidden">
                <motion.div
                    className="absolute top-0 left-0 h-full bg-primary"
                    style={{ boxShadow: '0 0 5px hsl(var(--primary)), 0 0 10px hsl(var(--primary))' }}
                    initial={{ width: '0%' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1, ease: 'linear' }}
                />
                </div>

                <div className="flex justify-between items-center text-sm">
                    <span className="text-shadow">STATUS: PROCESSING TX...</span>
                    <span className="text-shadow">{progress}%</span>
                </div>

                <div className="text-left p-4 rounded-lg border border-primary/20 bg-primary/5">
                    <p className="text-xs font-semibold text-primary/70 mb-1">TRANSACTION HASH</p>
                    <p className="text-sm break-all text-primary/80">{hash}</p>
                </div>
            </motion.div>
        ) : (
            <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
            >
                <ShieldCheck className="h-16 w-16 mx-auto text-primary mb-4" />
                <h2 className="text-2xl font-bold tracking-widest text-shadow mb-2">POLICY COMMIT COMPLETE</h2>
                <p className="text-lg text-primary/80">New RBAC configuration secured on the ledger.</p>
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
