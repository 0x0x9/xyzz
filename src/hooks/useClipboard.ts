
'use client';

import { useState, useEffect } from 'react';

// Hook pour surveiller le presse-papiers (simplifié)
export const useClipboard = () => {
    const [clipboardText, setClipboardText] = useState<string | null>(null);

    useEffect(() => {
        const handleFocus = async () => {
            try {
                // Demande de permission si nécessaire (fonctionne dans la plupart des navigateurs modernes sur focus)
                const text = await navigator.clipboard.readText();
                setClipboardText(text);
            } catch (err) {
                // L'utilisateur n'a pas accordé la permission ou une autre erreur
                // console.error('Failed to read clipboard:', err);
                setClipboardText(null);
            }
        };

        window.addEventListener('focus', handleFocus);
        // Tenter de lire une première fois au cas où la permission est déjà accordée
        handleFocus();

        return () => window.removeEventListener('focus', handleFocus);
    }, []);

    return { clipboardText };
}
