
'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useOverlay } from '@/hooks/useOverlay';
import { CloneWindow } from './clone/CloneWindow';

export function OverlayRoot() {
    const { isOpen, close } = useOverlay();
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                close();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [close]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
                    onClick={close}
                    role="dialog"
                    aria-modal="true"
                >
                    <motion.div
                        onClick={(e) => e.stopPropagation()}
                        initial={{ scale: prefersReducedMotion ? 1 : 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: prefersReducedMotion ? 1 : 0.95, opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
                    >
                      <CloneWindow />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
