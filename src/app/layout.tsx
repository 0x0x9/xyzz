
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import AnimatedBackground from '@/components/layout/animated-background';
import { PageTransitionProvider } from '@/hooks/use-page-transition';
import { FusionDockProvider } from '@/hooks/use-fusion-dock';
import { NotificationsProvider } from '@/hooks/use-notifications';
import { UIStateProvider } from '@/hooks/use-ui-state';
import { Manrope } from 'next/font/google';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/components/auth-component';
import { OverlayRoot } from '@/components/OverlayRoot';
import React from 'react';
import { ClientWrapper } from '@/components/client-wrapper';
import MobileBottomNav from '@/components/layout/mobile-bottom-nav';
import { useIsClient } from '@/hooks/use-is-client';

const fontBody = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: '(X)yzz. - L\'écosystème créatif. Réinventé.',
  description: 'Un écosystème web immersif pour les créatifs. Vente de matériel, logiciels, outils IA et une communauté dédiée.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={cn(
        "font-body antialiased relative min-h-screen bg-background",
        fontBody.variable
        )}>
        <UIStateProvider>
          <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
          >
            <ClientWrapper />
            <NotificationsProvider>
              <AuthProvider>
                <FusionDockProvider>
                  <PageTransitionProvider>
                    <AnimatedBackground />
                    <div className="relative z-10 flex flex-col min-h-screen">
                      {children}
                    </div>
                    <Toaster />
                    <OverlayRoot />
                    <MobileBottomNav />
                  </PageTransitionProvider>
                </FusionDockProvider>
              </AuthProvider>
            </NotificationsProvider>
          </ThemeProvider>
        </UIStateProvider>
      </body>
    </html>
  );
}
