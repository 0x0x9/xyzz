
'use client';

import { platformWeb as platform } from '@/lib/platform/web';
import type { Workflow, Step } from './workflows/types';

// Un type simple pour les événements de progression, peut être enrichi
export type ProgressEvent = {
  stage: 'start' | 'tool' | 'export' | 'handoff' | 'guide' | 'info' | 'done';
  label?: string;
  pct?: number;
};

// Mock `runIntent` car la logique complète n'est pas encore là
async function runIntent(intent: any): Promise<any> {
    console.log("Mock runIntent called with:", intent);
    return { kind: 'text', content: 'Mock result' };
}

export async function runWorkflowWeb(wf: Workflow, vars: Record<string, any>, emit: (e: ProgressEvent) => void) {
  const V = (s:string) => s.replace(/\$\{(\w+)\}/g,(_,k)=> vars[k] ?? '');
  let lastOutcome: any = {};

  emit({ stage: 'start', pct: 0 });

  for (const step of wf.steps) {
    const stepIndex = wf.steps.indexOf(step);
    const progress = (stepIndex + 1) / wf.steps.length;

    switch (step.type) {
      case 'launchApp': 
        emit({ stage: 'handoff', label: `Lancement de ${step.app}...`, pct: progress });
        if (step.app === 'vscode') {
          platform.openProtocol('vscode://', () => emit({ stage: 'info', label: 'VS Code non détecté' }));
        } else if (step.app === 'premiere') {
          platform.openProtocol('premierepro://', () => emit({ stage: 'info', label: 'Premiere Pro non détecté' }));
        } else {
          emit({ stage: 'guide', label: `Ouvrez ${step.app}` });
        }
        await new Promise(resolve => setTimeout(resolve, 1000)); // Laisse le temps au système d'ouvrir l'app
        break;
      
      // Les autres types de steps seront implémentés plus tard
      case 'runCapability':
        emit({stage:'tool', label: step.id, pct: progress });
        lastOutcome = await runIntent({ type:'custom', input:{ cap:step.id, ...(step.input || {}) }});
        if (lastOutcome.kind === 'error') {
            throw new Error(`Capability ${step.id} a échoué: ${lastOutcome.error}`);
        }
        vars.textContent = lastOutcome.content;
        break;

      case 'notify':
          emit({stage:'info', label: V(step.message)})
          break;
          
      default:
        console.warn(`Type d'étape non géré sur le web : ${step.type}`);
        break;
    }
  }
  emit({stage:'done', pct: 1});
}
