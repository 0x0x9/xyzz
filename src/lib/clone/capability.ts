
import type { Intent, Outcome } from './types';

export type ProgressEvent = { stage: string; label?: string; pct?: number };

export interface Capability {
  id: string;
  match: (intent: Intent) => number; // 0..1 pertinence
  run: (intent: Intent, emit: (ev: ProgressEvent) => void) => Promise<Outcome>;
}
