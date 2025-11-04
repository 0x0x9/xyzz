
import CastClient from "./client";
import { Podcast, ArrowRight, Bot, Mic, FileAudio } from "lucide-react";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Suspense } from 'react';

const features = [
    {
        icon: Mic,
        title: "Studio de Voix Multiples",
        description: "Assignez différentes voix IA à différents rôles ou intervenants pour créer des dialogues et des conversations naturelles."
    },
    {
        icon: FileAudio,
        title: "Sound Design Automatisé",
        description: "Oria peut analyser votre texte pour suggérer et insérer automatiquement des ambiances sonores et des effets pertinents."
    },
    {
        icon: Bot,
        title: "Mastering IA",
        description: "Une fois votre montage terminé, (X)cast applique un traitement audio professionnel pour un son de qualité diffusion, prêt à être publié."
    }
];

export default function CastPage() {
    return (
        <div className="w-full space-y-24">
            <section className="text-center mb-12">
                <div className="flex justify-center mb-6">
                    <div className="bg-gradient-to-r from-teal-400 via-cyan-500 to-sky-600 p-3 rounded-full w-fit animate-gradient-x">
                        <Podcast className="h-8 w-8 text-white" />
                    </div>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-cyan-500 to-sky-600 animate-gradient-x">
                (X)cast
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
                Votre studio de production de podcasts et de livres audio. De l'écriture à la diffusion, en passant par le sound design, le tout assisté par IA.
                </p>
                 <div className="mt-8">
                    <Button size="lg" className="rounded-full" asChild>
                        <Link href="/xos?open=cast">
                            Ouvrir dans (X)OS
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </section>
            
            <Suspense>
                <CastClient />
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
