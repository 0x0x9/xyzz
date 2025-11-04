
'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useOverlay } from '@/hooks/useOverlay';
import { useIntent } from '@/hooks/useIntent';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import { Settings, X } from 'lucide-react';
import { SettingsPanel } from './SettingsPanel';
import { cn } from '@/lib/utils';
import CommandBar from './CommandBar';
import { OutcomeCard } from './OutcomeCard';
import type { Intent } from '@/hooks/useIntent';


export function OverlayRoot() {
    const { isOpen, close } = useOverlay();
    const { state, outcome, run, reset } = useIntent();
    const [isSettingsOpen, setSettingsOpen] = useState(false);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                close();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [close]);

    useEffect(() => {
        if (!isOpen) {
            reset();
        }
    }, [isOpen, reset]);

    const handleRunIntent = (intent: Intent) => {
        run(intent);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
                    onClick={close}
                    role="dialog"
                    aria-modal="true"
                >
                    <motion.div
                        layout
                        onClick={(e) => e.stopPropagation()}
                        initial={{ scale: prefersReducedMotion ? 1 : 0.96, y: prefersReducedMotion ? 0 : 14, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: prefersReducedMotion ? 1 : 0.96, y: prefersReducedMotion ? 0 : 14, opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                        className={cn('glass-card w-[95vw] max-w-2xl text-foreground overflow-hidden flex flex-col max-h-[70vh]')}
                    >
                         <header className="flex items-center justify-between p-2 md:p-4 flex-shrink-0">
                           <div className="flex items-center gap-3">
                             {/* Placeholder for Orb */}
                           </div>
                            <div className="flex items-center gap-1 md:gap-2">
                              <Dialog open={isSettingsOpen} onOpenChange={setSettingsOpen}>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="icon"><Settings className="h-4 w-4"/></Button>
                                </DialogTrigger>
                                <DialogContent className="glass-card max-w-2xl text-foreground">
                                  <SettingsPanel />
                                </DialogContent>
                              </Dialog>
                              <Button variant="ghost" size="icon" onClick={close}><X className="h-5 w-5" /></Button>
                            </div>
                        </header>
                        
                        <main className="flex-1 min-h-0 flex flex-col justify-center items-center gap-4 p-4 pt-0">
                           <AnimatePresence mode="wait">
                                <motion.div
                                    key={state}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="w-full flex flex-col items-center justify-center flex-1"
                                >
                                    {outcome && <OutcomeCard out={outcome} onApply={close} />}
                                </motion.div>
                            </AnimatePresence>
                            <div className="w-full flex flex-col items-center px-4 pt-2 md:pt-4 flex-shrink-0">
                                <CommandBar onIntent={handleRunIntent} isWorking={state === 'working'} />
                            </div>
                        </main>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
