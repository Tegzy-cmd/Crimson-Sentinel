
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/`~';

const generateRandomString = (length: number) => {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

export function DecryptingAnimation() {
  const [progress, setProgress] = useState(0);
  const [displayText, setDisplayText] = useState('DECRYPTING BLOCKCHAIN RECORD...');

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 95);

    const textInterval = setInterval(() => {
        const targetText = 'DECRYPTING BLOCKCHAIN RECORD...';
        setDisplayText(currentText => {
            if (currentText === targetText && progress > 70) {
                clearInterval(textInterval);
                return targetText;
            }

            let nextText = '';
            for (let i = 0; i < targetText.length; i++) {
                if (i < currentText.length && currentText[i] === targetText[i] && Math.random() > 0.1) {
                    nextText += targetText[i];
                } else if (targetText[i] === ' ') {
                    nextText += ' ';
                }
                else {
                    nextText += characters.charAt(Math.floor(Math.random() * characters.length));
                }
            }
            // Gradually reveal the correct text
            const revealPosition = Math.floor(targetText.length * (progress / 100));
            return targetText.substring(0, revealPosition) + nextText.substring(revealPosition);
        });
    }, 75);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [progress]);

  return (
    <div className="w-full h-full bg-background text-primary font-mono flex flex-col items-center justify-center p-8 select-none">
      <div className="w-full max-w-md space-y-6">
        
        <div className="font-bold text-lg tracking-widest text-center h-6 overflow-hidden">
          <AnimatePresence>
            <motion.div
              key={displayText}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.05 }}
              className="text-shadow"
            >
              {displayText}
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
            <span className="text-shadow">STATUS: DECRYPTING...</span>
            <span className="text-shadow">{progress}%</span>
        </div>

        <div className="relative h-40 w-full border-2 border-primary/30 p-2 overflow-hidden bg-background/50">
            <div 
                className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background z-10"
            />
            <motion.div
                className="absolute top-0 left-0 w-full h-1 bg-primary/70"
                style={{ boxShadow: '0 0 8px 2px hsl(var(--primary))' }}
                animate={{ top: ['0%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <div className="text-xs text-primary/50 break-all leading-relaxed h-full overflow-hidden">
                {generateRandomString(2000)}
            </div>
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
