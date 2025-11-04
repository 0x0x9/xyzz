
'use client';

import { useTasks } from "@/stores/tasks";
import { cn } from "@/lib/utils";

type OrbState = 'idle' | 'listening' | 'suggesting' | 'working';

export function Orb() {
    const { tasks } = useTasks();
    const activeTask = tasks.find(t => t.status === 'running');

    let state: OrbState = 'idle';
    if (activeTask) {
        state = 'working';
    }
    // Note: 'listening' and 'suggesting' states would be controlled by useVoice hook

    const progress = activeTask ? activeTask.progress : 0;

    return (
        <div className="relative w-14 h-14 mb-4">
            <div className={cn(
                "absolute inset-0 rounded-full bg-primary transition-all duration-300",
                state === 'idle' && 'animate-pulse',
                state === 'listening' && 'scale-110',
                state === 'working' && 'opacity-30'
            )} style={{
                animationDuration: state === 'idle' ? '2s' : '1s',
            }}></div>

            {state === 'working' && (
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 36 36">
                    <path
                        className="stroke-primary"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        strokeWidth="4"
                        strokeDasharray={`${progress * 100}, 100`}
                        strokeLinecap="round"
                    />
                </svg>
            )}
            <div className="orb-halo"></div>
        </div>
    );
}

// Simple halo effect with CSS
const styles = `
.orb-halo {
    content: '';
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    background: hsl(var(--primary) / 0.3);
    filter: blur(20px);
    animation: halo-pulse 2.5s infinite alternate ease-in-out;
    z-index: -1;
}

@keyframes halo-pulse {
    0% { transform: scale(0.8); opacity: 0.5; }
    100% { transform: scale(1.1); opacity: 0.8; }
}
`;

if (typeof window !== 'undefined') {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
}
