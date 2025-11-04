
'use client';

import { Button } from "@/components/ui/button";
import { useOverlay } from "@/hooks/useOverlay";
import { useEffect } from "react";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ClonePage() {
    const { toggle } = useOverlay();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.altKey && e.code === 'Space') {
                e.preventDefault();
                toggle();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [toggle]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-8 text-foreground">
            <h1 className="text-4xl font-bold mb-4">Démonstration du Clone</h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
                Ceci est la page de démonstration pour la surcouche "Clone". Utilisez le raccourci clavier pour l'activer.
            </p>
            <Button onClick={toggle} size="lg">Ouvrir le clone (Alt + Espace)</Button>
            <div className="mt-12 text-left text-sm text-muted-foreground max-w-md space-y-2">
                <h2 className="font-semibold text-foreground">Gestes :</h2>
                <p><strong>Alt + Espace</strong> : Ouvre ou ferme le panneau du clone.</p>
                <p><strong>Échap</strong> : Ferme le panneau du clone s'il est ouvert.</p>
            </div>
            <Button variant="ghost" asChild className="absolute bottom-4 left-4">
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Retour à l'accueil
                </Link>
            </Button>
        </div>
    );
}
