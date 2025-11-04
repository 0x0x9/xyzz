
'use client';

import WelcomeClient from "@/app/welcome/client";

// Renamed to WelcomeApp to avoid circular dependency
export default function WelcomeApp() {
    return (
        <div className="h-full w-full bg-background overflow-y-auto no-scrollbar">
            <WelcomeClient />
        </div>
    );
}
