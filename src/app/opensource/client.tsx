
'use client';

import { motion } from 'framer-motion';
import { GitBranch, Book, Users, Heart, Code, Download, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { openSourceProjects } from '@/lib/opensource-data';


const contributionSteps = [
    { icon: Book, title: "Lisez notre guide", description: "Consultez notre guide du contributeur pour comprendre nos standards de code et nos processus." },
    { icon: GitBranch, title: "Choisissez un projet", description: "Explorez nos dépôts, trouvez une issue 'good first issue' ou proposez votre propre amélioration." },
    { icon: Code, title: "Développez", description: "Forkez le projet, créez votre branche, et commencez à coder. Notre communauté Discord est là pour vous aider." },
    { icon: Heart, title: "Soumettez une Pull Request", description: "Votre contribution sera examinée par nos mainteneurs. Ensemble, nous la peaufinerons pour l'intégrer." },
];

export default function OpenSourceClient() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-28 md:py-36 space-y-24 md:space-y-32">
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
        >
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <GitBranch className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                (X)source.
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
                Nous croyons que le futur de la création est ouvert. Rejoignez notre communauté de développeurs pour co-construire les outils de demain, de manière transparente et collaborative.
            </p>
             <div className="mt-8 flex justify-center gap-4">
                <Button size="lg" asChild>
                    <Link href="#getting-started">Commencer à contribuer</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link href="https://github.com/xyzz-ai" target="_blank">Explorer sur GitHub</Link>
                </Button>
            </div>
        </motion.section>

        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Projets mis en avant</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Plongez dans nos dépôts les plus actifs et commencez à faire la différence.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {openSourceProjects.map(repo => (
                    <Card key={repo.name} className="glass-card hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <CardTitle className="text-lg font-mono flex items-center gap-2">
                                  <repo.icon className="h-5 w-5 text-primary" />
                                  {repo.name}
                                </CardTitle>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                    <Heart className="h-4 w-4" />
                                    <span>{repo.stars}</span>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-sm flex-grow mb-4">{repo.description}</p>
                            <div className="flex justify-between items-center text-xs">
                                <span className="flex items-center gap-2">
                                    <span className="h-3 w-3 rounded-full bg-yellow-400" /> 
                                    {repo.lang}
                                </span>
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={`/opensource/${repo.slug}`}>Voir les détails <ArrowRight className="ml-2 h-4 w-4"/></Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </motion.section>

        <motion.section
            id="getting-started"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Comment Contribuer</h2>
                 <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Votre expertise est précieuse. Voici comment vous pouvez participer.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {contributionSteps.map((step, index) => (
                    <div key={step.title} className="text-center">
                        <div className="relative mb-6">
                            <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                                <step.icon className="h-8 w-8 text-primary"/>
                            </div>
                        </div>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                        <p className="text-muted-foreground mt-2">{step.description}</p>
                    </div>
                ))}
            </div>
        </motion.section>

         <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
        >
            <Card className="glass-card bg-gradient-to-r from-primary/10 to-accent/10">
                <CardContent className="p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4 text-center md:text-left">
                        <h2 className="text-3xl font-bold">Rejoignez la conversation</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl">Discutez avec les mainteneurs, posez vos questions et collaborez avec d'autres développeurs sur notre serveur Discord.</p>
                    </div>
                    <div className="flex justify-center md:justify-end">
                        <Button size="lg" className="rounded-full">
                           Rejoindre le Discord Développeur
                        </Button>
                    </div>
                </CardContent>
            </Card>
      </motion.section>
    </div>
  );
}
