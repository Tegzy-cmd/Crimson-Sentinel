'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
    'ANALYZING PROFILE DATA...',
    'CROSS-REFERENCING CRIMINAL HISTORY...',
    'EVALUATING KNOWN ASSOCIATES...',
    'COMPILING PSYCHOLOGICAL PROFILE...',
    'GENERATING BEHAVIORAL INSIGHTS...',
];

export function GeneratingAnalysisAnimation() {
  const [progress, setProgress] = useState(0);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 95); // Adjusted for a ~10s total duration

    const messageInterval = setInterval(() => {
        setCurrentMessageIndex(prev => (prev + 1) % messages.length);
    }, 2000);


    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  return (
    <div className="w-full h-full bg-background text-primary font-mono flex flex-col items-center justify-center p-8 select-none">
      <div className="w-full max-w-md space-y-6">
        
        <div className="font-bold text-lg tracking-wider text-center h-6 overflow-hidden">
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
            <span className="text-shadow">STATUS: PROCESSING...</span>
            <span className="text-shadow">{progress}%</span>
        </div>

        <style jsx>{`
            .text-shadow {
                text-shadow: 0 0 3px hsl(var(--primary)), 0 0 5px hsl(var(--primary));
            }
        `}</style>
      </div>
    </div>
  );
}
