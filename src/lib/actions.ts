
'use server';

import { useTasks } from '@/stores/tasks';

type ActionType = 'summarize' | 'emailDraft' | 'transcribe' | 'roughCutPlan' | 'codeExplain';

const mockAction = (updateProgress: (p: number) => void): Promise<string> => {
    return new Promise(resolve => {
        // AC: Tâches : exécution mock avec 3 ticks de progression et toast final.
        setTimeout(() => updateProgress(0.2), 500);
        setTimeout(() => updateProgress(0.6), 1200);
        setTimeout(() => {
            updateProgress(1.0);
            resolve("Mock result: Action completed successfully.");
        }, 2000);
    });
};

export async function runAction(
    type: ActionType,
    payload: any,
    updateProgress: (p: number) => void
): Promise<{ result: string }> {
    console.log(`Running mock action: ${type}`, payload);
    const result = await mockAction(updateProgress);
    return { result };
}
