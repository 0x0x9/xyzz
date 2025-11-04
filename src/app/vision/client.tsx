
'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Rocket, Beaker, Telescope, Workflow, Zap, Code, Shield, Layers, Globe, Star, Bot, Users, ShoppingCart, GitBranch, Link as LinkIcon, Download, Sparkles, MessageSquare, BookOpen, BrainCircuit, CheckCircle, Folder, Wand2 } from 'lucide-react';
import Link from 'next/link';

const cloneRoadmap = [
    {
        name: "Phase 1 : MVP",
        title: "Assistant de Tâches Efficace",
        icon: Rocket,
        color: "text-green-400",
        bgColor: "bg-green-500/10",
        description: "Construire une base solide qui démontre la puissance du concept d'assistant contextuel.",
        features: [
            {
                title: "Workflows personnels",
                description: "Enregistrez et relancez vos séquences d'actions les plus fréquentes.",
                icon: Workflow
            },
            {
                title: "Interaction Vocale & Clavier",
                description: "Un contrôle fluide via push-to-talk et des raccourcis clavier intuitifs.",
                icon: Zap
            },
            {
                title: "Superposition OS Élégante",
                description: "Une interface 'glassmorphism' réactive et performante pour une expérience utilisateur premium.",
                icon: Layers
            }
        ]
    },
    {
        name: "Phase 2 : Bêta",
        title: "Hub de Productivité Connecté",
        icon: Beaker,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
        description: "Étendre les capacités de Clone pour en faire une véritable plaque tournante de productivité.",
        features: [
            {
                title: "Contexte Riche et Adaptatif",
                description: "Détection automatique des projets (Git) et adaptation des suggestions au contexte (pro/perso, dev/design).",
                icon: Bot
            },
            {
                title: "Écosystème de Plugins (SDK v1)",
                description: "Permettre aux développeurs tiers de créer des intégrations pour VS Code, Figma, Premiere...",
                icon: Code
            },
            {
                title: "Partage de Workflows",
                description: "Importez et exportez des workflows pour standardiser les processus au sein de votre équipe.",
                icon: Users
            },
        ]
    },
    {
        name: "Phase 3 : Vision",
        title: "Assistant Proactif & Créatif",
        icon: Telescope,
        color: "text-purple-400",
        bgColor: "bg-purple-500/10",
        description: "Transformer Clone en un véritable compagnon qui anticipe vos besoins.",
        features: [
            {
                title: "Compagnon Créatif IA",
                description: "Clone apprend de vos habitudes et vous propose des workflows optimisés avant même que vous y pensiez.",
                icon: Star
            },
            {
                title: "Continuité Cross-Device",
                description: "Commencez une tâche sur votre station de travail et reprenez-la de manière transparente sur le web.",
                icon: Globe
            },
            {
                title: "Marketplace de Plugins & Workflows",
                description: "Une plateforme communautaire pour découvrir, partager et monétiser des extensions et des automatisations.",
                icon: ShoppingCart
            }
        ]
    }
];

const osRoadmap = [
    {
        name: "Phase 1 : MVP",
        title: "Virtualisation Stable",
        icon: Rocket,
        color: "text-green-400",
        bgColor: "bg-green-500/10",
        description: "Établir une base robuste pour faire tourner plusieurs OS sans friction.",
        features: [
            {
                title: "Dual Boot sans redémarrage",
                description: "Passez de Windows à Linux en un clic, avec un partage de fichiers de base.",
                icon: Layers
            },
            {
                title: "Gestionnaire de ressources",
                description: "Interface simple pour allouer CPU et RAM à chaque OS invité.",
                icon: Zap
            },
        ]
    },
    {
        name: "Phase 2 : Bêta",
        title: "Intégration Transparente",
        icon: Beaker,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
        description: "Effacer les frontières entre les systèmes d'exploitation.",
        features: [
            {
                title: "Presse-papiers Universel",
                description: "Copiez sur macOS, collez sur Windows. Simplement.",
                icon: LinkIcon
            },
            {
                title: "(X)bridge v1",
                description: "Support du multi-GPU avec des cartes identiques pour une accélération des rendus.",
                icon: Code
            },
             {
                title: "Accès Natif (X)cloud",
                description: "Votre cloud est monté comme un disque local dans chaque OS, sans synchronisation.",
                icon: Globe
            },
        ]
    },
    {
        name: "Phase 3 : Vision",
        title: "Fusion Totale",
        icon: Telescope,
        color: "text-purple-400",
        bgColor: "bg-purple-500/10",
        description: "L'OS devient invisible, seuls vos outils et vos fenêtres comptent.",
        features: [
            {
                title: "Fenêtres sans frontières",
                description: "Ouvrez une application Windows à côté d'une application macOS sur le même bureau.",
                icon: Layers
            },
            {
                title: "(X)bridge Hétérogène",
                description: "Combinez la puissance d'un GPU NVIDIA et AMD pour des tâches différentes en simultané.",
                icon: GitBranch
            },
            {
                title: "Orchestration par Oria",
                description: "L'IA alloue dynamiquement les ressources système à la volée en fonction de vos actions.",
                icon: Bot
            },
        ]
    }
];

const oriaRoadmap = [
    {
        name: "Phase 1 : MVP",
        title: "Assistant Conversationnel",
        icon: Rocket,
        color: "text-green-400",
        bgColor: "bg-green-500/10",
        description: "Répondre aux questions et exécuter des commandes simples de manière fiable.",
        features: [
            {
                title: "Requêtes directes",
                description: "Oria peut générer du texte, du code ou une palette de couleurs à la demande.",
                icon: MessageSquare
            },
            {
                title: "Lancement d'outils",
                description: "Ouvrir n'importe quelle application de la suite (X)yzz par son nom.",
                icon: Zap
            },
        ]
    },
    {
        name: "Phase 2 : Bêta",
        title: "Chef d'Orchestre",
        icon: Beaker,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
        description: "Comprendre des intentions complexes et coordonner plusieurs outils.",
        features: [
            {
                title: "Orchestration de Flux",
                description: "Capacité à lancer des séquences d'outils comme le fait (X)flux pour générer un projet complet.",
                icon: Workflow
            },
            {
                title: "Conscience du Contexte",
                description: "Oria sait sur quel projet vous travaillez dans Pulse et adapte ses réponses.",
                icon: Bot
            },
             {
                title: "Prise d'initiative limitée",
                description: "Proposer de lancer un outil pertinent après une génération (ex: 'Voulez-vous ouvrir ce code dans (X).alpha ?').",
                icon: Sparkles
            },
        ]
    },
    {
        name: "Phase 3 : Vision",
        title: "Partenaire Créatif Proactif",
        icon: Telescope,
        color: "text-purple-400",
        bgColor: "bg-purple-500/10",
        description: "Anticiper les besoins et devenir une véritable source d'inspiration.",
        features: [
            {
                title: "Apprentissage des habitudes",
                description: "Oria analyse vos workflows et vous propose des automatisations personnalisées.",
                icon: Star
            },
            {
                title: "Mémoire à long terme",
                description: "Se souvient de vos projets précédents pour enrichir ses suggestions futures.",
                icon: BrainCircuit
            },
            {
                title: "Découverte et serendipité",
                description: "Propose de manière proactive des idées, des articles ou des créations de la communauté susceptibles de vous inspirer.",
                icon: Globe
            },
        ]
    }
];

const toolsRoadmap = [
    {
        name: "Phase 1 : MVP",
        title: "Suite d'Outils Indépendants",
        icon: Rocket,
        color: "text-green-400",
        bgColor: "bg-green-500/10",
        description: "Chaque outil IA est performant dans sa spécialité.",
        features: [
            {
                title: "Génération de haute qualité",
                description: "Des résultats fiables et pertinents pour chaque outil, de (X)frame à (X)motion.",
                icon: CheckCircle
            },
            {
                title: "Interface claire",
                description: "Chaque outil dispose d'une interface web dédiée, simple et intuitive.",
                icon: Layers
            },
        ]
    },
    {
        name: "Phase 2 : Bêta",
        title: "Interopérabilité",
        icon: Beaker,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
        description: "Les outils commencent à communiquer et à travailler ensemble.",
        features: [
            {
                title: "Glisser-déposer entre outils",
                description: "Faites glisser une palette de (X)palette sur une maquette (X)frame pour l'appliquer.",
                icon: LinkIcon
            },
            {
                title: "Hub de projet Pulse",
                description: "Tous les livrables générés (scripts, images, plans) sont centralisés dans votre projet Pulse.",
                icon: Folder
            },
             {
                title: "Bibliothèque de prompts partagée",
                description: "Sauvegardez vos meilleurs prompts et réutilisez-les dans différents outils.",
                icon: BookOpen
            },
        ]
    },
    {
        name: "Phase 3 : Vision",
        title: "Canevas Créatif Unifié",
        icon: Telescope,
        color: "text-purple-400",
        bgColor: "bg-purple-500/10",
        description: "Les frontières entre les outils s'estompent pour une expérience de création totale.",
        features: [
            {
                title: "Édition Transversale",
                description: "Modifiez un élément sur une maquette (X)frame et voyez la modification se répercuter sur la vidéo (X)motion qui l'utilise.",
                icon: GitBranch
            },
            {
                title: "Génération Continue",
                description: "Oria observe votre travail et génère en permanence des variations et des suggestions en arrière-plan.",
                icon: Bot
            },
            {
                title: "API Unifiée",
                description: "Une seule API pour interagir avec l'ensemble de la suite créative, permettant des intégrations tierces puissantes.",
                icon: Code
            },
        ]
    }
];

const Section = ({ id, title, description, roadmap, mainIcon: MainIcon }: { id: string, title: string, description: string, roadmap: typeof cloneRoadmap, mainIcon: React.ElementType }) => (
    <motion.section 
        id={id}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6 }}
        className="space-y-16"
    >
        <div className="text-center">
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <MainIcon className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">{title}</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">{description}</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {roadmap.map((phase, phaseIndex) => (
                <motion.div
                    key={phase.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: phaseIndex * 0.1 }}
                >
                    <div className="text-center mb-8">
                        <div className={`inline-flex items-center gap-3 ${phase.bgColor} text-lg font-semibold ${phase.color} px-6 py-3 rounded-full border border-current`}>
                            <phase.icon className="h-6 w-6" />
                            <span>{phase.name}</span>
                        </div>
                        <h3 className="mt-4 text-2xl md:text-3xl font-bold">{phase.title}</h3>
                    </div>
                    <div className="space-y-4">
                        {phase.features.map((feature) => (
                             <Card key={feature.title} className="glass-card p-6 h-full text-center items-center flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 mb-4">
                                    <feature.icon className="h-6 w-6 text-primary" />
                                </div>
                                <h4 className="text-lg font-semibold">{feature.title}</h4>
                                <p className="text-muted-foreground text-sm mt-1 flex-grow">{feature.description}</p>
                            </Card>
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
    </motion.section>
);


export default function VisionClient() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-28 md:py-36 space-y-32 md:space-y-48">
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-4xl mx-auto"
            >
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                    Notre Vision Produit
                </h1>
                <p className="mt-6 text-lg md:text-xl text-muted-foreground">
                    Nous construisons un écosystème où la technologie s'efface pour laisser place à la créativité pure. Découvrez notre feuille de route pour chaque pilier de la plateforme (X)yzz.ai.
                </p>
            </motion.section>

            <Section 
                id="clone"
                title="Clone"
                description="Notre assistant IA contextuel, conçu pour être une extension de votre pensée."
                roadmap={cloneRoadmap}
                mainIcon={Sparkles}
            />

            <Section 
                id="xos"
                title="(X)OS"
                description="Le système d'exploitation qui brise les barrières entre les mondes créatifs."
                roadmap={osRoadmap}
                mainIcon={Layers}
            />
            
            <Section 
                id="oria"
                title="Oria"
                description="L'intelligence centrale qui orchestre l'ensemble de l'écosystème."
                roadmap={oriaRoadmap}
                mainIcon={Bot}
            />

             <Section 
                id="tools"
                title="Suite d'Outils IA"
                description="Un ensemble d'experts virtuels qui collaborent pour donner vie à vos projets."
                roadmap={toolsRoadmap}
                mainIcon={Wand2}
            />

             <motion.section
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center"
            >
                <h2 className="text-3xl md:text-4xl font-bold">Prêt à construire le futur ?</h2>
                <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                    Cette feuille de route est notre étoile du berger. Rejoignez-nous pour la transformer en réalité.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button asChild size="lg">
                        <Link href="/xos">Lancer l'environnement (X)OS</Link>
                    </Button>
                     <Button asChild size="lg" variant="outline">
                        <Link href="/contact">Discuter avec l'équipe</Link>
                    </Button>
                </div>
            </motion.section>
        </div>
    );
}
