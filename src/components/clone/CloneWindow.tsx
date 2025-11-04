'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import { Settings, X, GitBranch, Play } from 'lucide-react';
import { useOverlay } from '@/hooks/useOverlay';
import { useWorkflows } from '@/stores/workflows';
import { SettingsPanel } from './SettingsPanel';
import CommandBar from './CommandBar';
import { useIntent } from '@/hooks/useIntent';
import type { Intent, Outcome } from '@/hooks/useIntent';

// A simplified version of the old OutcomeCard, now directly inside CloneWindow
function SimpleOutcomeDisplay({ out, onApply }: { out: Outcome; onApply: () => void; }) {
  const handleCopy = () => {
    if (out.content) {
      navigator.clipboard.writeText(out.content);
    }
  };

  return (
    <motion.div 
      className="p-4 md:p-6 rounded-2xl w-full bg-black/10 border border-white/15" 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }}
    >
      <h3 className="text-lg font-semibold mb-2 text-white">{out.title ?? 'Résultat'}</h3>
      <div className="max-h-[50vh] md:max-h-60 overflow-y-auto text-white/80 text-sm no-scrollbar">
        {out.kind === 'text' && <div className="prose prose-sm max-w-none prose-invert whitespace-pre-wrap">{out.content}</div>}
        {out.kind === 'error' && <div className="text-red-400">{out.error}</div>}
      </div>
      <div className="mt-4 border-t border-white/10 pt-4 flex flex-col sm:flex-row gap-2">
        <Button onClick={onApply} className="flex-1">Terminé</Button>
      </div>
    </motion.div>
  );
}


export function CloneWindow() {
    const { close } = useOverlay();
    const { state, outcome, run, reset } = useIntent();
    const [isSettingsOpen, setSettingsOpen] = useState(false);
    const { list: workflowList } = useWorkflows();

    const pinnedWorkflows = workflowList.slice(0, 3);

    const PinnedWorkflows = () => (
        <div className="mt-4 w-full max-w-lg">
            <h3 className="text-sm font-semibold text-center text-muted-foreground mb-3">Workflows rapides</h3>
            <div className="space-y-3">
                {pinnedWorkflows.map((wf: any) => (
                    <button
                        key={wf.id}
                        className="w-full text-left p-3 rounded-lg bg-black/10 hover:bg-black/20 border border-white/10 flex items-center justify-between"
                        onClick={() => run({ type: 'workflow', input: { id: wf.id }, context: {} } as Intent)}
                    >
                        <div className="flex items-center gap-3">
                            <GitBranch className="h-5 w-5 text-primary" />
                            <div>
                                <p className="font-semibold">{wf.name}</p>
                                <p className="text-xs text-muted-foreground">{(wf.apps || []).join(', ')}</p>
                            </div>
                        </div>
                        <Play className="h-5 w-5 text-muted-foreground" />
                    </button>
                ))}
            </div>
        </div>
    );

    return (
        <div className="w-[640px] glass-card flex flex-col max-h-[70vh] text-foreground">
            <header className="window-drag-handle flex items-center justify-between px-3 py-1.5 border-b border-white/10 flex-shrink-0 cursor-grab active:cursor-grabbing">
                <div className="flex items-center gap-1.5">
                    <button onClick={close} className="w-3.5 h-3.5 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"></button>
                    <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/30"></div>
                    <div className="w-3.5 h-3.5 rounded-full bg-green-500/30"></div>
                </div>
                <span className="text-sm font-medium text-white/80 select-none">Clone</span>
                <div className="flex items-center gap-1">
                     <Dialog open={isSettingsOpen} onOpenChange={setSettingsOpen}>
                        <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7"><Settings className="h-4 w-4" /></Button>
                        </DialogTrigger>
                        <DialogContent className="glass-card max-w-2xl text-foreground">
                            <SettingsPanel />
                        </DialogContent>
                    </Dialog>
                    <Button variant="ghost" size="icon" onClick={close} className="h-7 w-7"><X className="h-5 w-5" /></Button>
                </div>
            </header>

            <main className="flex-1 min-h-0 p-6 flex flex-col justify-center items-center">
                {state === 'idle' && !outcome && <PinnedWorkflows />}
                {outcome && <SimpleOutcomeDisplay out={outcome} onApply={close} />}
            </main>

            <footer className="p-4 border-t border-white/10">
                <CommandBar onIntent={run} isWorking={state === 'working'} />
            </footer>
        </div>
    );
}
