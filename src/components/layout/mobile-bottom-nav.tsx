
'use client';

import { Home, Store, Compass, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useIsMobile } from '@/hooks/use-is-client';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

const navItems = [
    { href: '/', label: 'Accueil', icon: Home },
    { href: '/tools', label: 'Outils', icon: Compass },
    { href: '/store', label: 'Boutique', icon: Store },
    { href: '/account', label: 'Compte', icon: User },
];

export default function MobileBottomNav() {
    const pathname = usePathname();
    const isMobile = useIsMobile();
    
    if (!isMobile) {
        return null;
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="fixed bottom-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-xl border-t border-border/50 z-40 lg:hidden"
            >
                <div className="grid h-full max-w-lg grid-cols-4 mx-auto">
                    {navItems.map((item) => {
                        const isActive = (item.href === '/' && pathname === '/') || (item.href !== '/' && pathname.startsWith(item.href));
                        return (
                            <Link href={item.href} key={item.label} className="inline-flex flex-col items-center justify-center px-5 hover:bg-accent/10 group">
                                <item.icon className={cn(
                                    "w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary transition-colors",
                                    isActive && "text-primary"
                                )}/>
                                <span className={cn(
                                    "text-xs text-muted-foreground group-hover:text-primary transition-colors",
                                     isActive && "text-primary font-semibold"
                                )}>
                                    {item.label}
                                </span>
                            </Link>
                        )
                    })}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
