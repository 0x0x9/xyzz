
import LegalClient from "./client";
import { Scale, ArrowRight, FileSignature, Landmark, ShieldCheck } from "lucide-react";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Suspense } from 'react';

const features = [
    {
        icon: FileSignature,
        title: "Génération de Contrats",
        description: "Créez des contrats de freelance, des accords de confidentialité (NDA) ou des licences d'utilisation simples adaptés à vos projets créatifs."
    },
    {
        icon: Landmark,
        title: "Analyse de Risques",
        description: "Soumettez une image ou un texte et laissez l'IA évaluer les risques potentiels liés aux droits d'auteur ou à la propriété intellectuelle."
    },
    {
        icon: ShieldCheck,
        title: "Modèles Vérifiés",
        description: "Utilisez une bibliothèque de modèles de documents juridiques de base, conçus pour les besoins courants des créateurs indépendants et des studios."
    }
];

export default function LegalPage() {
    return (
        <div className="w-full space-y-24">
            <section className="text-center mb-12">
                <div className="flex justify-center mb-6">
                    <div className="bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 p-3 rounded-full w-fit animate-gradient-x">
                        <Scale className="h-8 w-8 text-white" />
                    </div>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 animate-gradient-x">
                (X)legal
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
                Votre assistant juridique IA. Protégez vos créations, générez des contrats et naviguez les aspects légaux de vos projets avec confiance.
                </p>
                 <div className="mt-8">
                    <Button size="lg" className="rounded-full" asChild>
                        <Link href="/xos?open=legal">
                            Ouvrir dans (X)OS
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </section>
            
            <Suspense>
                <LegalClient />
            </Suspense>

            <section className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    {features.map((feature, index) => (
                        <div key={feature.title}>
                            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-6">
                                <feature.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold">{feature.title}</h3>
                            <p className="text-muted-foreground mt-3">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
