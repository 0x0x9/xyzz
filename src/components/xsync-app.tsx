
'use client';

import XSyncClient from "@/app/xsync/client";

export default function XSyncApp() {
    return (
        <div className="h-full w-full bg-transparent overflow-y-auto no-scrollbar p-6">
           <XSyncClient />
        </div>
    );
}
