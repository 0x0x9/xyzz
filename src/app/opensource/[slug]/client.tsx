
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle, GitBranch, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { openSourceProjects } from '@/lib/opensource-data';

export default function ProjectDetailClient({ slug }: { slug: string }) {
    const project = openSourceProjects.find(p => p.slug === slug);

    if (!project) {
        // This should theoretically not happen if `generateStaticParams` is correct,
        // but it's good practice for robustness.
        notFound();
    }
    
    const {
        name,
        icon: Icon,
        longDescription,
        features,
        repoUrl,
        docsUrl,
    } = project;

    return (
        <div className="container mx-auto px-4 md:px-6 py-28 md:py-36">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <Button asChild variant="ghost" className="mb-8">
                        <Link href="/opensource">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour à (X)source
                        </Link>
                    </Button>
                </motion.div>

                <motion.header 
                    className="space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-2xl border border-primary/20 w-fit">
                            <Icon className="h-8 w-8 text-primary" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight font-mono">{name}</h1>
                    </div>
                    <p className="text-xl text-muted-foreground">{longDescription}</p>
                    <div className="flex gap-4">
                        <Button asChild>
                            <Link href={repoUrl} target="_blank">
                                <GitBranch className="mr-2 h-4 w-4" />
                                Voir sur GitHub
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={docsUrl} target="_blank">
                                <BookOpen className="mr-2 h-4 w-4" />
                                Documentation
                            </Link>
                        </Button>
                    </div>
                </motion.header>

                <motion.div 
                    className="mt-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle>Fonctionnalités Clés</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-500 mt-1 shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </motion.div>
                
                <motion.div 
                    className="mt-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <Card className="glass-card">
                         <CardHeader>
                            <CardTitle>Comment commencer ?</CardTitle>
                            <CardDescription>Suivez ces étapes pour votre première contribution.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <div className="prose prose-invert dark:prose-invert max-w-none text-muted-foreground">
                            <ol>
                                <li><strong>Explorez le dépôt :</strong> Prenez le temps de comprendre la structure du projet en visitant le <a href={repoUrl} target="_blank">dépôt GitHub</a>.</li>
                                <li><strong>Trouvez une issue :</strong> Cherchez les issues avec le label <code>good first issue</code> ou <code>help wanted</code>. C'est le meilleur point de départ.</li>
                                <li><strong>Installez l'environnement :</strong> Suivez les instructions du fichier <code>CONTRIBUTING.md</code> pour mettre en place votre environnement de développement local.</li>
                                <li><strong>Codez :</strong> Créez une nouvelle branche pour votre fonctionnalité ou votre correctif. N'hésitez pas à demander de l'aide sur notre Discord.</li>
                                <li><strong>Soumettez votre Pull Request :</strong> Une fois que vous êtes satisfait de votre travail, ouvrez une PR. Nous l'examinerons avec attention.</li>
                            </ol>
                           </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
