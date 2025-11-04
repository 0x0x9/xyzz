
'use client';

import { useState, useCallback } from 'react';

// Mock types to ensure component stability
export type Intent = {
    type: 'custom' | 'workflow';
    input: any;
    context: any;
};

export type Outcome = {
    kind: 'text' | 'error';
    title?: string;
    content?: string;
    error?: string;
    meta?: any;
};

export type ProgressEvent = {
    stage: 'start' | 'tool' | 'export' | 'handoff' | 'guide' | 'info' | 'done';
    label?: string;
    pct?: number;
};

type IntentState = 'idle' | 'working' | 'done';

async function runMockIntent(intent: Intent, emit: (e: ProgressEvent) => void): Promise<Outcome> {
    emit({ stage: 'start', pct: 0 });
    await new Promise(resolve => setTimeout(resolve, 500));
    emit({ stage: 'tool', label: 'Analyse...', pct: 0.3 });
    await new Promise(resolve => setTimeout(resolve, 1000));
    emit({ stage: 'tool', label: 'Génération...', pct: 0.7 });
    await new Promise(resolve => setTimeout(resolve, 800));
    emit({ stage: 'done', pct: 1 });

    if (intent.type === 'workflow') {
        return {
            kind: 'text',
            title: `Workflow "${intent.input.id}" terminé`,
            content: 'Le workflow a été exécuté avec succès (simulation).',
        };
    }
    
    return {
        kind: 'text',
        title: "Réponse d'Oria",
        content: `Ceci est une réponse simulée pour : "${intent.input.text}"`,
    };
}


export function useIntent() {
    const [state, setState] = useState<IntentState>('idle');
    const [steps, setSteps] = useState<{ label: string }[]>([]);
    const [progress, setProgress] = useState(0);
    const [outcome, setOutcome] = useState<Outcome | null>(null);

    const emit = useCallback((event: ProgressEvent) => {
        if (event.stage === 'tool' && event.label) {
            setSteps(prev => [...prev, { label: event.label }]);
        }
        if (event.pct) {
            setProgress(event.pct);
        }
    }, []);

    const run = useCallback(async (intent: Intent) => {
        setState('working');
        setSteps([]);
        setProgress(0);
        setOutcome(null);

        try {
            const result = await runMockIntent(intent, emit);
            setOutcome(result);
        } catch (e: any) {
            setOutcome({ kind: 'error', error: e.message || 'Une erreur est survenue.' });
        } finally {
            setState('done');
        }
    }, [emit]);

    const reset = useCallback(() => {
        setState('idle');
        setOutcome(null);
        setSteps([]);
        setProgress(0);
    }, []);

    return { state, steps, progress, outcome, run, reset };
}
