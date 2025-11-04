
import RigClient from "./client";
import { Bone, ArrowRight, Bot, Sparkles, User } from "lucide-react";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Suspense } from 'react';

const features = [
    {
        icon: Bot,
        title: "Rigging Automatisé",
        description: "Importez votre modèle 3D statique. (X)rig analyse sa topologie et génère automatiquement un squelette d'animation (rig) optimisé."
    },
    {
        icon: Sparkles,
        title: "Animations de Base",
        description: "Obtenez un ensemble d'animations fondamentales (marche, course, repos) générées par l'IA, prêtes à être utilisées ou personnalisées."
    },
    {
        icon: User,
        title: "Expressions Faciales",
        description: "Pour les personnages humanoïdes, (X)rig peut générer un ensemble de 'blend shapes' pour les expressions faciales de base (joie, tristesse, etc.)."
    }
];

export default function RigPage() {
    return (
        <div className="w-full space-y-24">
            <section className="text-center mb-12">
                <div className="flex justify-center mb-6">
                    <div className="bg-gradient-to-r from-blue-400 via-sky-500 to-indigo-600 p-3 rounded-full w-fit animate-gradient-x">
                        <Bone className="h-8 w-8 text-white" />
                    </div>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-sky-500 to-indigo-600 animate-gradient-x">
                (X)rig
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
                L'animateur de personnages IA. Donnez vie à vos modèles 3D en générant automatiquement squelettes et animations de base.
                </p>
                 <div className="mt-8">
                    <Button size="lg" className="rounded-full" asChild>
                        <Link href="/xos?open=rig">
                            Ouvrir dans (X)OS
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </section>
            
            <Suspense>
                <RigClient />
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
