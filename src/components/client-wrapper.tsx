
'use client';

import CustomCursor from '@/components/ui/custom-cursor';
import { useIsClient } from '@/hooks/use-is-client';

export function ClientWrapper() {
    const isClient = useIsClient();

    if (!isClient) {
        return null;
    }

    return (
        <>
            <CustomCursor />
        </>
    );
}
