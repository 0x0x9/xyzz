
'use client';

import XTrainClient from "@/app/xtrain/client";

export default function XTrainApp() {
    return (
        <div className="h-full w-full bg-background overflow-y-auto no-scrollbar p-6">
            <XTrainClient />
        </div>
    );
}
