
'use client';

import { Layers, Cpu, Clock, CheckCircle, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const softwareBenefits = [
    "Accès en avant-première aux fonctionnalités de pointe.",
    "Influence directe sur le développement via vos retours.",
    "Rejoignez une communauté de pionniers et d'innovateurs.",
    "Mises à jour fréquentes avec les dernières améliorations."
];

const hardwareBenefits = [
    "Réservez votre place dans les premières séries de production.",
    "Bénéficiez d'un statut de 'early adopter' avec des avantages exclusifs.",
    "Garantie d'une machine optimisée dès le premier jour.",
    "Suivi personnalisé de l'avancement de votre commande."
];

export default function StatusClient() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-28 md:py-36 space-y-24 md:space-y-32">
        <section className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                Statut de nos Produits
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
                Nous construisons le futur de la création, et nous le faisons en toute transparence avec vous, notre communauté. Voici le statut actuel de nos produits.
            </p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <Card className="glass-card h-full">
                <CardHeader className="text-center">
                    <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 mb-4">
                        <Layers className="h-8 w-8 text-primary"/>
                    </div>
                    <CardTitle className="text-3xl font-bold">Suite Logicielle (X)yzz.ai</CardTitle>
                    <CardDescription className="text-base">
                        <span className="font-semibold text-primary">Statut : Bêta Ouverte</span>
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-muted-foreground text-center">
                        Toute notre suite logicielle, y compris (X)OS et nos outils IA, est actuellement en phase Bêta. Cela signifie que vous avez accès à des technologies de pointe en cours de finalisation. Votre utilisation et vos retours sont essentiels pour nous aider à parfaire l'expérience.
                    </p>
                    <ul className="space-y-3">
                        {softwareBenefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                <span>{benefit}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="text-center pt-4">
                        <Button asChild>
                            <Link href="/tools">Explorer les outils</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="glass-card h-full">
                <CardHeader className="text-center">
                    <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 mb-4">
                        <Cpu className="h-8 w-8 text-primary"/>
                    </div>
                    <CardTitle className="text-3xl font-bold">Workstations (X)yzz</CardTitle>
                    <CardDescription className="text-base">
                       <span className="font-semibold text-primary">Statut : En Précommande</span>
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-muted-foreground text-center">
                        Nos stations de travail sont en phase finale de R&D. Pour garantir une expérience sans compromis, les précommandes ouvriront en 2025 pour des livraisons estimées en 2026.
                    </p>
                    <ul className="space-y-3">
                        {hardwareBenefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <Package className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                <span>{benefit}</span>
                            </li>
                        ))}
                    </ul>
                     <div className="text-center pt-4">
                        <Button asChild>
                            <Link href="/store">Précommander une machine</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </section>
    </div>
  );
}
