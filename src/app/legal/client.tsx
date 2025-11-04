
'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const XLegalApp = dynamic(() => import('@/components/xlegal-app'), {
  ssr: false,
  loading: () => (
    <Card className="glass-card max-w-4xl mx-auto w-full">
        <CardHeader className="text-center">
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="h-5 w-80 mx-auto mt-2" />
        </CardHeader>
        <CardContent>
            <Skeleton className="h-48 w-full" />
        </CardContent>
    </Card>
  ),
});

export default function LegalClient() {
    return (
        <Suspense>
            <XLegalApp />
        </Suspense>
    );
}
