
'use client';

import AccountingClient from "@/app/accounting/client";

export default function AccountingApp() {
    return (
        <div className="h-full w-full bg-background overflow-y-auto no-scrollbar p-6">
            <AccountingClient />
        </div>
    );
}
