'use client';

import { useState } from 'react';
import { Button } from '../ui/button';
import { Mic, Send } from 'lucide-react';
import { useVoice } from '@/hooks/useVoice';
import { getActiveContext } from '@/lib/context';
import type { Intent } from '@/lib/clone/types';
import { usePersona } from '@/stores/persona';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '../ui/tooltip';
import { cn } from '@/lib/utils';

export default function CommandBar({ onIntent, isWorking }: { onIntent: (intent: Intent) => void; isWorking: boolean; }) {
    const [inputValue, setInputValue] = useState('');
    const { isAvailable, isListening, start, stop } = useVoice({ onResult: (transcript) => setInputValue(transcript) });
    const { tone, currentSoftware, currentTask } = usePersona();

    const handleSubmit = () => {
        if (!inputValue.trim()) return;
        const activeContext = { ...getActiveContext(), persona: { tone }, software: currentSoftware, task: currentTask };
        onIntent({ type: 'custom', input: { text: inputValue }, context: activeContext });
        setInputValue('');
    };

    return (
        <div className="w-full max-w-xl">
            <div className="relative">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    placeholder="Je vous écoute..."
                    className="w-full h-14 rounded-full bg-black/20 border border-white/20 px-6 pr-28 text-white placeholder:text-white/50 focus-ring"
                    disabled={isWorking}
                />
                <div className="absolute top-1/2 right-2 -translate-y-1/2 flex items-center gap-1">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button type="button" size="icon" onMouseDown={start} onMouseUp={stop} onTouchStart={start} onTouchEnd={stop} disabled={!isAvailable || isWorking} className={cn('rounded-full h-10 w-10 bg-transparent hover:bg-white/10', isListening ? 'text-red-500' : '')}>
                                    <Mic className="h-5 w-5" />
                                </Button>
                            </TooltipTrigger>
                            {!isAvailable && (<TooltipContent className="glass-card"><p>Reconnaissance vocale non disponible.</p></TooltipContent>)}
                        </Tooltip>
                    </TooltipProvider>
                    <Button type="button" size="icon" onClick={handleSubmit} className="rounded-full h-10 w-10 bg-primary hover:bg-primary/90" disabled={isWorking || !inputValue.trim()}>
                        <Send className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
