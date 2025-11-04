
'use client';

import { useEffect, useCallback } from 'react';
import { useOverlay } from './useOverlay';

export function useHotkey() {
    const { toggle, close } = useOverlay();

    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        // AC: Hotkey Alt+Espace toggle overlay ; Esc ferme ; pas d’interférence avec les champs de saisie.
        const target = event.target as HTMLElement;
        const isInputFocused = ['INPUT', 'TEXTAREA'].includes(target.tagName);
        
        if (event.altKey && event.code === 'Space') {
            event.preventDefault();
            toggle();
        } else if (event.key === 'Escape') {
            close();
        }
    }, [toggle, close]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]);
}
