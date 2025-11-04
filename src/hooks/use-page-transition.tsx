
'use client';

import { createContext, useContext, useState, ReactNode, useEffect, useRef, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface PageTransitionContextType {
    isTransitioning: boolean;
    performTransition: (href: string) => void;
}

const PageTransitionContext = createContext<PageTransitionContextType | undefined>(undefined);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
    const [isTransitioning, setIsTransitioning] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    const performTransition = useCallback((href: string) => {
        if (pathname !== href) {
            setIsTransitioning(true);
            router.push(href);
        }
    }, [pathname, router]);

    useEffect(() => {
        setIsTransitioning(false);
    }, [pathname]);

    return (
        <PageTransitionContext.Provider value={{ isTransitioning, performTransition }}>
            {children}
        </PageTransitionContext.Provider>
    );
}

export function usePageTransition() {
    const context = useContext(PageTransitionContext);
    if (context === undefined) {
        throw new Error('usePageTransition doit être utilisé à l\'intérieur d\'un PageTransitionProvider');
    }
    return context;
}
