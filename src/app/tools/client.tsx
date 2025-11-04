
'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Wand2, BrainCircuit, Layers, Lightbulb, Calendar, Network,
  Film, Image as ImageIconLucide, AudioLines, FileText,
  Guitar, Music, SquareTerminal, LayoutTemplate, Terminal, CodeXml, ArrowRight, View,
  FileKey, FilePenLine, Presentation, Users, Cloud, Sparkles as XInspireIcon, Calculator,
  CheckCircle, ChevronDown, Rocket, Bone, Scale, Podcast, GitBranch
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import OriaAnimation from '@/components/ui/oria-animation';

const environments = [
  {
    title: '(X)OS',
    description: 'L’environnement unifié qui connecte vos outils, fichiers et idées. La base de votre créativité.',
    href: '/xos',
    icon: Layers,
    videoSrc: 'https://www.youtube.com/embed/SqJGQ25sc8Q?autoplay=1&mute=1&loop=1&playlist=SqJGQ25sc8Q&controls=0&showinfo=0&autohide=1'
  },
  {
    title: '(X)cloud',
    description: 'Votre espace de stockage intelligent. Synchronisation, partage et collaboration fluides.',
    href: '/cloud',
    icon: Cloud,
    videoSrc: 'https://www.youtube.com/embed/YUEb23FQVhA?autoplay=1&mute=1&loop=1&playlist=YUEb23FQVhA&controls=0&showinfo=0&autohide=1'
  },
  {
    title: '(X)Light',
    description: 'Un espace de création immersif pour se concentrer sur l’essentiel : vos idées.',
    href: '/lightenv',
    icon: XInspireIcon,
    videoSrc: 'https://www.youtube.com/embed/wLiwRGYaVnw?autoplay=1&mute=1&loop=1&playlist=wLiwRGYaVnw&controls=0&showinfo=0&autohide=1'
  }
];

const toolCategories = [
  {
    id: 'strategy',
    name: 'Stratégie & Idéation',
    description: 'Posez les fondations solides de votre projet.',
    tools: [
      { title: '(X)flux', description: 'Transformez une idée brute en projet complet.', href: '/flux', icon: Wand2 },
      { title: 'Maestro', description: 'Orchestrez vos projets de A à Z.', href: '/maestro', icon: BrainCircuit },
      { title: '(X)brand', description: 'Définissez la voix et les couleurs de votre marque.', href: '/brand-identity', icon: Layers },
      { title: '(X)promptor', description: 'Transformez une idée vague en prompts créatifs.', href: '/promptor', icon: Lightbulb },
      { title: '(X)persona', description: 'Créez des profils d’utilisateurs pour mieux cibler.', href: '/persona', icon: Users },
      { title: '(X)agenda', description: 'Organisez vos tâches et idées avec l’IA.', href: '/agenda', icon: Calendar },
      { title: '(X)nexus', description: 'Déployez vos idées en cartes mentales visuelles.', href: '/nexus', icon: Network },
      { title: '(X)Inspire', description: 'Une pause créative immersive pour l’inspiration.', href: '/inspire', icon: XInspireIcon }
    ]
  },
  {
    id: 'content',
    name: 'Contenu Visuel & Vidéo',
    description: 'Passez de l’idée à la réalité visuelle.',
    tools: [
      { title: '(X)motion', description: 'Générez des scripts vidéo complets, scène par scène.', href: '/motion', icon: Film },
      { title: 'Image', description: 'Créez des visuels uniques à partir de mots.', href: '/image', icon: ImageIconLucide },
      { title: '(X)deck', description: 'Construisez des présentations percutantes.', href: '/deck', icon: Presentation },
    ]
  },
  {
    id: 'audio',
    name: 'Audio, Voix & Musique',
    description: 'Composez et trouvez votre style sonore.',
    tools: [
      { title: '(X)muse', description: 'Votre partenaire pour l’écriture et les styles musicaux.', href: '/muse', icon: Guitar },
      { title: '(X)sound', description: 'Générez des effets sonores et ambiances sur demande.', href: '/sound', icon: Music },
      { title: '(X)voice', description: 'Donnez une voix de haute qualité à vos textes.', href: '/voice', icon: AudioLines },
      { title: '(X)cast', description: 'Produisez des podcasts et livres audio avec l\'IA.', href: '/cast', icon: Podcast },
    ]
  },
  {
    id: 'design-dev',
    name: 'Design & Développement',
    description: 'Construisez des solutions techniques et visuelles.',
    tools: [
      { title: '(X).alpha', description: 'Éditeur de code assisté par IA pour générer et débugger.', href: '/editor', icon: SquareTerminal },
      { title: '(X)frame', description: 'Esquissez des interfaces et wireframes en code.', href: '/frame', icon: LayoutTemplate },
      { title: '(X)code', description: 'Générateur de snippets pour tous les langages.', href: '/code', icon: CodeXml },
      { title: '(X)term', description: 'Interface CLI pour interagir avec vos outils.', href: '/terminal', icon: Terminal }
    ]
  },
  {
    id: 'production-utils',
    name: 'Production & Utilitaires',
    description: 'Accélérez vos tâches quotidiennes et professionnelles.',
    tools: [
      { title: '(X)format', description: 'Reformatez et réécrivez tout texte selon vos besoins.', href: '/format', icon: FilePenLine },
      { title: '(X)change', description: 'Convertisseur universel pour fichiers (images, docs).', href: '/convert', icon: FileKey },
      { title: '(X)count', description: 'Gérez revenus, dépenses et factures simplement.', href: '/accounting', icon: Calculator },
      { title: '(X)forge', description: 'Déployez vos applications web en un clic.', href: '/xforge', icon: Rocket },
      { title: '(X)reality', description: 'Prévisualisez vos modèles 3D en AR/VR.', href: '/reality', icon: View },
      { title: '(X)rig', description: 'Générez squelettes et animations pour vos modèles 3D.', href: '/rig', icon: Bone },
      { title: '(X)legal', description: 'Générez des documents juridiques simples.', href: '/legal', icon: Scale },
    ]
  },
];

const EnvironmentCard = ({ env }: { env: typeof environments[0] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <Link href={env.href} className="block group">
      <motion.div
        ref={ref}
        whileHover={{ scale: 1.03, borderColor: 'hsla(var(--primary) / 0.5)' }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden glass-card border border-border/50"
      >
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <iframe
            src={env.videoSrc}
            title={env.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full object-cover scale-[1.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 group-hover:bg-black/40 transition-colors duration-300" />
        </motion.div>
        <div className="relative z-10 p-8 h-full flex flex-col justify-end text-white">
          <div className="p-3 bg-white/15 rounded-xl border border-white/20 mb-4 w-fit backdrop-blur-md">
            <env.icon className="h-7 w-7 text-white" />
          </div>
          <h3 className="text-3xl font-bold tracking-tight">{env.title}</h3>
          <p className="max-w-md text-white/85 mt-2 text-sm">{env.description}</p>
          <motion.div
            className="mt-4 flex items-center text-sm font-medium text-primary"
            whileHover={{ x: 8 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            Découvrir <ArrowRight className="ml-2 h-4 w-4" />
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
};

const ToolCard = ({ tool, index }: { tool: typeof toolCategories[0]['tools'][0]; index: number }) => {
  return (
    <Link href={tool.href} className="block group h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="p-6 h-full flex flex-col rounded-3xl glass-card border border-border/50 hover:border-primary/50 hover:-translate-y-2 transition-all duration-300"
      >
        <div className="bg-primary/10 p-3 rounded-xl mb-4 w-fit border border-primary/20">
          <tool.icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-lg font-semibold mb-2 text-foreground">{tool.title}</h3>
        <p className="text-muted-foreground flex-grow text-sm">{tool.description}</p>
        <motion.div
          className="flex items-center text-sm font-medium text-primary mt-4"
          whileHover={{ x: 8 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          Lancer l’outil <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1" />
        </motion.div>
      </motion.div>
    </Link>
  );
};

const HeroSection = () => {
    return (
        <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-center">
            <div className="relative z-10 px-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-cyan-300 via-purple-400 to-pink-400"
                >
                    L’Écosystème (X)yzz
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-4 text-lg md:text-xl text-foreground/85 max-w-3xl"
                >
                    Une plateforme unifiée d’outils et d’environnements IA, conçue pour transformer vos idées en réalité.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-8"
                >
                    <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                        <Link href="#tools">Explorer les outils</Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

const OriaSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [30, 0, 0, -30]);

  return (
    <section ref={ref} className="container mx-auto px-4 md:px-6 py-24">
      <motion.div
        style={{ opacity, y }}
        className="relative glass-card rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 opacity-20">
          <OriaAnimation className="w-full h-full" />
        </div>
        <div className="relative z-10 text-center md:text-left flex-1">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Oria, votre chef d’orchestre IA</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl">
            Oria connecte vos outils, anticipe vos besoins et fluidifie vos workflows. Parlez-lui pour lancer des projets ou trouver l’outil parfait.
          </p>
          <Button asChild size="lg" className="mt-8 rounded-full">
            <Link href="/oria">Découvrir Oria <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
          <OriaAnimation className="w-full h-full" />
        </div>
      </motion.div>
    </section>
  );
};

const ToolsSection = () => {
  const [activeCategory, setActiveCategory] = useState(toolCategories[0].id);
  const activeTools = toolCategories.find(c => c.id === activeCategory)?.tools || [];

  return (
    <section id="tools" className="container mx-auto px-4 md:px-6 py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">La Suite d’Outils IA</h2>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
          Un arsenal d’experts IA pour transformer vos idées en réalité, de l’idéation à la livraison.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <aside className="lg:col-span-1 lg:sticky top-28 self-start">
          <nav className="flex flex-col gap-3">
            {toolCategories.map(category => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.02, backgroundColor: 'hsla(var(--card) / 0.5)' }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  'p-4 text-left rounded-xl border-2 transition-all duration-300',
                  'bg-card/95 hover:bg-card/50',
                  activeCategory === category.id
                    ? 'border-accent shadow-accent/20'
                    : 'border-border hover:border-primary/30'
                )}
              >
                <h3 className="text-md font-semibold mb-1 text-foreground">{category.name}</h3>
                <p className="text-xs text-muted-foreground">{category.description}</p>
              </motion.button>
            ))}
          </nav>
        </aside>
        <main className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {activeTools.map((tool, index) => (
                <ToolCard key={tool.href} tool={tool} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </section>
  );
};

const FAQSection = () => {
    const faqData = [
    {
        question: 'Qu’est-ce que l’écosystème (X)yzz ?',
        answer: 'Une plateforme unifiée d’environnements et d’outils IA conçus pour chaque étape de votre processus créatif, orchestrée par Oria.'
    },
    {
        question: 'Comment Oria fonctionne-t-elle ?',
        answer: 'Oria est une IA conversationnelle qui connecte les outils, anticipe vos besoins et automatise les tâches pour fluidifier vos workflows.'
    },
    {
        question: 'Puis-je essayer les outils gratuitement ?',
        answer: 'Oui, chaque outil propose une démo gratuite. Certains nécessitent un abonnement pour des fonctionnalités avancées.'
    },
    {
        question: 'Les outils sont-ils compatibles multi-plateformes ?',
        answer: 'Oui, les environnements (X)OS, (X)cloud et (X)Light fonctionnent sur Windows, Linux et macOS.'
    },
    {
        question: 'Comment accéder à (X)cloud ?',
        answer: 'Inscrivez-vous sur /cloud pour un espace de stockage intelligent avec synchronisation et collaboration.'
    }
    ];

  return (
    <section className="container mx-auto px-4 md:px-6 py-24">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Questions Fréquentes</h2>
      <Accordion type="single" collapsible className="max-w-3xl mx-auto">
        {faqData.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left font-medium">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

const TrustBadges = () => {
  const badges = [
    'Support 24/7',
    'Démos gratuites',
    'Sécurisé par Oria',
    'Multi-plateforme'
  ];

  return (
    <section className="container mx-auto px-4 md:px-6 py-12">
      <div className="flex flex-wrap gap-3 justify-center">
        {badges.map(badge => (
          <span
            key={badge}
            className="text-xs rounded-full border border-border bg-background/50 px-3 py-1.5 backdrop-blur-md"
          >
            {badge}
          </span>
        ))}
      </div>
    </section>
  );
};

export default function ToolsClient() {
  return (
    <div className="text-foreground">
      <HeroSection />
      <section className="container mx-auto px-4 md:px-6 py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Nos Environnements</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Les piliers de votre workflow, où créativité et productivité convergent.
          </p>
        </div>
        <div className="space-y-8">
          {environments.map(env => (
            <EnvironmentCard key={env.title} env={env} />
          ))}
        </div>
      </section>
      <OriaSection />
      <ToolsSection />
      <FAQSection />
      <TrustBadges />
      <footer className="container mx-auto px-4 md:px-6 py-12 text-center text-xs text-muted-foreground">
        © 2025 (X)yzz.ai. Tous droits réservés.
      </footer>
    </div>
  );
}
