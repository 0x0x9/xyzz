
'use client';

import { create } from 'zustand';
// This store is now deprecated in favor of the new useIntent hook
// It is kept for legacy components but should not be used for new development.

type TaskStatus = 'queued' | 'running' | 'done' | 'error';
type ActionType = 'summarize' | 'emailDraft' | 'transcribe' | 'roughCutPlan' | 'codeExplain';

interface Task {
    id: string;
    type: ActionType;
    label: string;
    status: TaskStatus;
    progress: number;
    meta?: any;
    result?: string;
}

interface TasksState {
    tasks: Task[];
    addTask: (task: Omit<Task, 'id' | 'status' | 'progress'>) => void;
    // The queue processing logic is removed as it's now handled by the Intent Orchestrator
}

let taskIdCounter = 0;

export const useTasks = create<TasksState>((set, get) => ({
    tasks: [],
    addTask: (taskInfo) => {
        // This is a simplified version now, just to add tasks to the list.
        // The actual execution is handled by useIntent.
        const newTask: Task = {
            ...taskInfo,
            id: `task-${taskIdCounter++}`,
            status: 'queued',
            progress: 0,
        };
        set(state => ({ tasks: [newTask] }));
    },
    processQueue: () => {
      // Deprecated
    }
}));
