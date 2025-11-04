
'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const XCastApp = dynamic(() => import('@/components/xcast-app'), {
  ssr: false,
  loading: () => (
    <Card className="glass-card max-w-4xl mx-auto w-full">
        <CardHeader className="text-center">
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="h-5 w-80 mx-auto mt-2" />
        </CardHeader>
        <CardContent>
            <Skeleton className="h-64 w-full" />
        </CardContent>
    </Card>
  ),
});

export default function CastClient() {
    return (
        <Suspense>
            <XCastApp />
        </Suspense>
    );
}
