
// types/workflow.ts

// This file is based on the user's detailed specification for the Workflow feature.

/**
 * Defines the trigger for a workflow, which can be voice, a keyboard shortcut,
 * or a specific application context.
 */
export type Trigger =
  | { kind: 'voice'; phrase: string }
  | { kind: 'shortcut'; combo: string }
  | { kind: 'context'; app: 'premiere' | 'vscode' | 'browser'; when?: Record<string, any> };

/**
 * Defines a single step within a workflow execution.
 */
export type Step =
  | { type: 'launchApp'; app: 'premiere' | 'vscode' | 'app'; args?: Record<string, any> }
  | { type: 'openProject'; path: string }
  | { type: 'setContext'; data: Record<string, any> }
  | { type: 'runCapability'; id: string; input?: Record<string, any> } // Internal tools
  | { type: 'applyDiff'; target: string; options?: Record<string, any> } // e.g., _CLONE, PR draft
  | { type: 'export'; format: 'srt' | 'mp4' | 'md' | 'json'; to?: string }
  | { type: 'prompt'; message: string } // User prompt
  | { type: 'notify'; message: string };

/**
 * Represents a complete, executable workflow.
 */
export interface Workflow {
  id: string;
  name: string;
  apps: Array<'premiere' | 'vscode' | 'browser' | 'other'>; // For discovery
  variables?: Record<string, { label: string; default?: string }>;
  triggers: Trigger[];
  steps: Step[];
}
