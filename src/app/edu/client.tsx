
'use client';

import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Code, Palette, Video, GraduationCap, ArrowRight, Star, Music, BrainCircuit, Mic, FileVideo, AppWindow, Building } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { learningTracks, type LearningTrack } from '@/lib/edu-data';

const trackIcons: { [key: string]: React.ElementType } = {
    'design': Palette,
    'dev': Code,
    'video': Video,
    'audio': Music,
    'strategy': BrainCircuit
};

const objectives = [
    {
        title: "Créer une Application Web",
        description: "De l'idée au déploiement, apprenez à utiliser l'IA pour générer du code et des interfaces.",
        icon: AppWindow,
        trackSlug: "developpement-web-ia",
    },
    {
        title: "Lancer un Projet Vidéo",
        description: "Apprenez à générer des scripts, des voix-off et des concepts visuels pour vos vidéos.",
        icon: FileVideo,
        trackSlug: "production-audio-intelligente", // Placeholder, ideally a video track would exist
    },
    {
        title: "Développer une Marque",
        description: "Définissez une identité visuelle et vocale forte pour votre projet ou votre entreprise.",
        icon: Building,
        trackSlug: "initiation-design-ia",
    }
];


export default function EduClient() {

  const userProgress = {
    completedTracks: 1,
    inProgressTracks: 2,
    badges: ['Initiateur (X)frame', 'Explorateur (X)OS'],
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-28 md:py-36 space-y-24 md:space-y-32">
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
        >
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <GraduationCap className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                (X)edu
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
                Apprenez en faisant. Transformez vos compétences avec des parcours guidés et des studios pratiques au cœur de l'écosystème (X)yzz.
            </p>
        </motion.section>

        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <Card className="glass-card">
                 <CardHeader>
                    <CardTitle>Votre progression</CardTitle>
                 </CardHeader>
                 <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-background/50 p-4 rounded-lg text-center">
                            <p className="text-3xl font-bold">{userProgress.completedTracks}</p>
                            <p className="text-sm text-muted-foreground">Parcours terminés</p>
                        </div>
                        <div className="bg-background/50 p-4 rounded-lg text-center">
                            <p className="text-3xl font-bold">{userProgress.inProgressTracks}</p>
                            <p className="text-sm text-muted-foreground">Parcours en cours</p>
                        </div>
                    </div>
                     <div className="bg-background/50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2 text-sm">Badges Obtenus</h4>
                        <div className="flex flex-wrap gap-2">
                           {userProgress.badges.map(badge => (
                             <Badge key={badge} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                                <Star className="h-3 w-3 mr-1.5"/>
                                {badge}
                            </Badge>
                           ))}
                        </div>
                    </div>
                 </CardContent>
            </Card>
        </motion.section>

        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
        >
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Commencez par votre objectif</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Sélectionnez ce que vous voulez accomplir, et nous vous guiderons.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {objectives.map((obj, index) => (
                    <Card key={index} className="glass-card flex flex-col text-center items-center p-6">
                        <div className="mx-auto w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 mb-4">
                            <obj.icon className="h-8 w-8 text-primary" />
                        </div>
                        <CardHeader className="p-0">
                            <CardTitle>{obj.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 mt-2 flex-grow">
                            <CardDescription>{obj.description}</CardDescription>
                        </CardContent>
                        <CardFooter className="p-0 mt-6 w-full">
                             <Button asChild className="w-full">
                                <Link href={`/edu/tracks/${obj.trackSlug}`}>Commencer <ArrowRight className="ml-2 h-4 w-4"/></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </motion.section>

        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Tous les Parcours</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Explorez notre catalogue complet de formations.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {learningTracks.map((track) => {
                    const Icon = trackIcons[track.category] || BookOpen;
                    return (
                        <Card key={track.slug} className="glass-card flex flex-col hover:-translate-y-2 transition-transform duration-300">
                            <CardHeader>
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-3 rounded-lg bg-primary/10 border border-primary/20`}>
                                        <Icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <Badge variant="outline">{track.level}</Badge>
                                </div>
                                <CardTitle className="pt-2">{track.title}</CardTitle>
                                 <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
                                    <span>{track.duration}</span>
                                    <span>&bull;</span>
                                    <span>{track.modules.length} Modules</span>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription>{track.description}</CardDescription>
                            </CardContent>
                            <CardFooter>
                                <Button asChild className="w-full">
                                    <Link href={`/edu/tracks/${track.slug}`}>Commencer le parcours <ArrowRight className="ml-2 h-4 w-4"/></Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
        </motion.section>
    </div>
  );
}
