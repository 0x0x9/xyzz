
'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Workflow } from '@/lib/clone/workflows/types';

// This is a placeholder for the actual workflow runner logic
// which will be implemented in a separate file (e.g., core/runWorkflow.ts)
async function runWorkflow(workflowId: string, variables?: Record<string, string>) {
  console.log(`Simulating run for workflow ${workflowId} with variables:`, variables);
  // Here, we would import and call the actual runner logic, which would
  // in turn call capabilities and platform-specific functions.
  await new Promise(resolve => setTimeout(resolve, 2000));
  console.log(`Workflow ${workflowId} finished.`);
}

const exampleWorkflow: Workflow = {
  "id": "wf_montage_interview_fast",
  "name": "Montage rapide d'interview",
  "apps": ["premiere"],
  "variables": {
    "project": {"label":"Projet Premiere (.prproj)"},
    "lang": {"label":"Langue", "default":"fr"},
    "silenceDb": {"label":"Seuil silence (dB)", "default":"-35"},
    "minSilenceMs": {"label":"Silence min (ms)", "default":"400"}
  },
  "triggers": [
    {"kind":"voice","phrase":"Lance montage interview"},
    {"kind":"shortcut","combo":"Alt+Shift+M"},
    {"kind":"context","app":"premiere"}
  ],
  "steps": [
    {"type":"launchApp","app":"premiere"},
    {"type":"openProject","path":"${project}"},
    {"type":"runCapability","id":"video.transcribe", "input":{"lang":"${lang}"}},
    {"type":"applyDiff","target":"sequence:_CLONE"},
    {"type":"export","format":"srt"},
    {"type":"notify","message":"V0 prête — SRT + chapitres + lower-thirds"}
  ]
};

type WorkflowsState = {
  list: Workflow[];
  add: (workflow: Workflow) => void;
  run: (id: string, variables?: Record<string, string>) => Promise<void>;
};

export const useWorkflows = create<WorkflowsState>()(
  persist(
    (set, get) => ({
      list: [exampleWorkflow],
      add: (workflow: Workflow) => {
        set(state => ({
          list: [...state.list.filter(w => w.id !== workflow.id), workflow]
        }));
      },
      run: async (id: string, variables?: Record<string, string>) => {
        const workflow = get().list.find(w => w.id === id);
        if (!workflow) {
          console.error(`Workflow with id ${id} not found.`);
          return;
        }
        await runWorkflow(id, variables);
      },
    }),
    {
      name: 'clone-workflows-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
