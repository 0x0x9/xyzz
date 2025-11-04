
"use client";

import React, { useState, useRef, Suspense } from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { 
  ArrowRight, 
  Terminal, 
  Wand2, 
  BrainCircuit, 
  Layers, 
  Lightbulb, 
  Calendar, 
  Network, 
  Film, 
  Image as ImageIconLucide, 
  AudioLines, 
  FileText, 
  Guitar, 
  Music, 
  SquareTerminal, 
  LayoutTemplate,
  Cpu,
  Sparkles,
  BookOpen,
  Paintbrush,
  Users,
  CheckCircle,
  MonitorPlay,
  Download,
  Zap,
  Package,
  ShoppingBag,
  Check,
  Heart
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import HomepageOriaChat from '@/components/homepage-oria';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { products, type Product } from '@/lib/products';
import { AiConfigurator } from './ai-configurator';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Configuration } from './ui/pc-configurator';
import { Card, CardContent } from './ui/card';

function AnimatedSection({ children, className }: { children: React.ReactNode, className?: string }) {
    const ref = useRef(null);
     const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.9", "start 0.5"]
    });
    
    return (
        <motion.div ref={ref} style={{ opacity: scrollYProgress, y: useTransform(scrollYProgress, [0, 1], [50, 0])}} className={className}>
            {children}
        </motion.div>
    )
}

function ImmersiveFeatureSection({ title, description, buttonText, buttonHref, videoId, icon: Icon }: {
    title: string,
    description: string,
    buttonText: string,
    buttonHref: string,
    videoId: string,
    icon: React.ElementType
}) {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start end', 'end start'],
    });

    const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
    const contentOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.8, 1], [0, 1, 1, 0]);
    const contentY = useTransform(scrollYProgress, [0.1, 0.4], [50, 0]);

    return (
        <div ref={targetRef} className="h-[120vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <motion.div style={{ scale: videoScale }} className="absolute inset-0">
                    <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId.split('?')[0]}&controls=0&showinfo=0&autohide=1&wmode=transparent`}
                        title={title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full object-cover scale-[1.5]"
                    ></iframe>
                    <div className="absolute inset-0 bg-black/50"></div>
                </motion.div>
                <motion.div 
                    style={{ opacity: contentOpacity, y: contentY }}
                    className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-8"
                >
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 [text-shadow:0_4px_20px_rgba(0,0,0,0.5)]">
                       {title}
                    </h2>
                    <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto [text-shadow:0_2px_10px_rgba(0,0,0,0.5)]">
                        {description}
                    </p>
                    <div className="pt-8">
                        <Button size="lg" asChild className="rounded-full text-lg">
                            <Link href={buttonHref}>
                                {buttonText} <Icon className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

const toolCategories = [
  {
    id: 'strategy',
    name: 'Stratégie & Idéation',
    description: 'Posez les fondations solides de votre projet.',
    tools: [
      {
        title: '(X)flux',
        description: "Transformez une idée brute en projet complet.",
        href: '/flux',
        icon: Wand2,
      },
      {
        title: 'Maestro',
        description: "Orchestrez vos projets de A à Z.",
        href: '/xos?open=maestro',
        icon: BrainCircuit,
      },
       {
        title: '(X)brand',
        description: 'Définissez la voix et les couleurs de votre marque.',
        href: '/xos?open=brand-identity',
        icon: Layers,
      },
      {
        title: '(X)promptor',
        description: 'Transformez une idée vague en prompts créatifs.',
        href: '/xos?open=promptor',
        icon: Lightbulb,
      },
       {
        title: '(X)agenda',
        description: "Organisez vos tâches et vos idées avec l'IA.",
        href: '/xos?open=agenda',
        icon: Calendar,
      },
       {
        title: '(X)nexus',
        description: 'Déployez vos idées en cartes mentales visuelles.',
        href: '/xos?open=nexus',
        icon: Network,
      },
    ],
  },
  {
    id: 'content',
    name: 'Création de Contenu',
    description: 'Passez de l\'idée à la réalité.',
    tools: [
       {
        title: '(X)motion',
        description: 'Générez des vidéos complètes avec IA.',
        href: '/xos?open=motion',
        icon: Film,
      },
      {
        title: 'Image',
        description: 'Créez des visuels uniques à partir de mots.',
        href: '/xos?open=image',
        icon: ImageIconLucide,
      },
      {
        title: '(X)voice',
        description: 'Donnez une voix à vos textes et sons.',
        href: '/xos?open=voice',
        icon: AudioLines,
      },
       {
        title: 'Texte',
        description: 'Rédigez des articles, scripts, et plus.',
        href: '/xos?open=text',
        icon: FileText,
      },
    ],
  },
  {
    id: 'music',
    name: 'Musique & Son',
    description: 'Composez, créez et trouvez votre style.',
    tools: [
       {
        title: '(X)muse',
        description: "Trouvez l'inspiration et écrivez vos prochains textes.",
        href: '/xos?open=muse',
        icon: Guitar,
      },
       {
        title: '(X)sound',
        description: 'Générez des effets sonores et des ambiances.',
        href: '/xos?open=sound',
        icon: Music,
      },
    ],
  },
  {
    id: 'design',
    name: 'Design & Dev',
    description: 'Peaufinez et construisez des solutions.',
    tools: [
      {
        title: '(X).alpha',
        description: 'Éditez, générez, débuggez et prévisualisez votre code.',
        href: '/xos?open=editor',
        icon: SquareTerminal,
      },
      {
        title: '(X)frame',
        description: 'Esquissez des interfaces et des wireframes.',
        href: '/xos?open=frame',
        icon: LayoutTemplate,
      },
    ]
  },
  {
    id: 'lab',
    name: 'Le Laboratoire',
    description: 'Testez nos outils expérimentaux.',
    tools: [
      {
        title: '(X)code',
        description: 'Générez et exécutez du code dans un environnement sécurisé.',
        href: '/xos?open=code',
        icon: Terminal,
      },
    ]
  },
];

const ecosystemLinks = [
    { 
        title: "Communauté", 
        description: "Échangez avec d'autres créatifs sur le forum et découvrez les dernières actualités sur le blog.", 
        href: "/community",
        icon: Users,
        image: "/images/homepage/community.webp",
        imageHint: "creative team meeting"
    },
    { 
        title: "Galerie (X)hibit", 
        description: "Explorez les créations de la communauté propulsées par l'IA.", 
        href: "/gallery",
        icon: Paintbrush,
        image: "/images/homepage/gallery.webp",
        imageHint: "art gallery"
    },
    { 
        title: "Rejoignez l'équipe", 
        description: "Nous recherchons des talents passionnés pour façonner le futur avec nous.", 
        href: "/careers",
        icon: Sparkles,
        image: "/images/homepage/careers.webp",
        imageHint: "person working on laptop"
    },
];

const hardwareProducts = products.filter(p => p.category === 'Matériel' && ['(X)-φ (fi)', '(X)-α (alpha)', '(X)-π (pi)'].includes(p.name));

const plans = [
    {
        name: "Découverte",
        price: "0€",
        priceDetails: "/toujours",
        description: "Explorez les bases de l'écosystème.",
        features: ["Accès limité aux outils IA", "5 Go de stockage (X)cloud", "Support communautaire"],
        buttonText: "Commencer gratuitement",
        href: "/signup",
        isFeatured: false,
    },
    {
        name: "XOS Pro",
        price: "29.99€",
        priceDetails: "/mois",
        description: "La suite complète pour les créatifs exigeants.",
        features: ["Accès illimité à tous les outils IA", "1 To de stockage (X)cloud", "Support prioritaire", "Collaboration en temps réel"],
        buttonText: "Choisir le plan Pro",
        href: "/subscribe",
        isFeatured: true,
    },
    {
        name: "Entreprise",
        price: "Sur devis",
        priceDetails: "",
        description: "Pour les équipes et les studios.",
        features: ["Fonctionnalités Pro", "Gestion d'équipe", "Sécurité renforcée (SSO)", "Support dédié"],
        buttonText: "Contacter les ventes",
        href: "/contact",
        isFeatured: false,
    }
];


const HomePageClient = () => {
  const [activeCategory, setActiveCategory] = useState(toolCategories[0].id);
  const activeTools = toolCategories.find(c => c.id === activeCategory)?.tools || [];
  const xPhiProduct = products.find(p => p.name === '(X)-φ (fi)');
  const router = useRouter();
  const { toast } = useToast();

    const handleAiConfigSelect = (newConfig: Configuration, modelName: string, modelId: number) => {
        const params = new URLSearchParams({
            cpu: newConfig.cpu,
            gpu: newConfig.gpu,
            ram: newConfig.ram,
            storage: newConfig.storage,
        });
        
        toast({
            title: `Redirection vers ${modelName}`,
            description: "Nous vous redirigeons vers la page du produit recommandé avec votre configuration.",
        });

        router.push(`/store/${modelId}?${params.toString()}`);
    };

  return (
    <>
      <Header />
      <main>
        <section className="container mx-auto px-4 md:px-6 py-36 md:py-48 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70 mb-6">
            Là où la créativité prend vie. <br />
            <span className="text-accent">Votre symphonie, unifiée.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            (X)yzz.ai est une suite d'outils interconnectés, conçue pour transformer vos idées en projets complets. 
            Commencez par discuter avec Oria, notre IA d'orchestration.
          </p>
          <HomepageOriaChat />
        </section>

        <ImmersiveFeatureSection
            title="(X)OS : Le cœur de votre créativité."
            description="Ce n'est pas un système d'exploitation. C'est une extension de votre imagination, un environnement unifié où tous vos outils et idées convergent."
            buttonText="Découvrir (X)OS"
            buttonHref="/welcome"
            videoId="SqJGQ25sc8Q"
            icon={Sparkles}
        />
        <ImmersiveFeatureSection
            title="workstation : la puissance incarnée."
            description="La performance n'est que le début. La Station X-1 est conçue pour une synergie parfaite avec (X)OS, libérant une puissance de calcul et une fluidité sans précédent."
            buttonText="Explorer le matériel"
            buttonHref="/hardware"
            videoId="ozGQ2q4l4ys"
            icon={Cpu}
        />
         <ImmersiveFeatureSection
            title="Pourquoi (X)yzz.ai est différent."
            description="Plongez au cœur de notre technologie et découvrez ce qui nous rend uniques. Explorez nos avantages concurrentiels en détail."
            buttonText="Découvrir les avantages"
            buttonHref="/features"
            videoId="crtsXQdtqbw"
            icon={Zap}
        />
        
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-16">
            <AnimatedSection>
                <div className="text-center max-w-2xl mx-auto">
                    <p className="text-xl md:text-2xl text-foreground">
                        Même en version bêta, chaque détail est pensé, chaque interaction est fluide. 
                        Nous construisons le futur, et le voyage est aussi important que la destination.
                    </p>
                </div>
            </AnimatedSection>
        </section>

        <section className="container mx-auto px-4 md:px-6 mb-24 md:mb-32">
            <AnimatedSection>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="glass-card p-8 flex flex-col justify-between">
                      <div>
                          <div className="flex items-center gap-3 mb-3">
                              <Layers className="h-6 w-6 text-primary" />
                              <h3 className="text-xl font-bold">Logiciels en Bêta</h3>
                          </div>
                          <p className="text-muted-foreground mb-4">Accédez en avant-première à nos outils IA et participez à leur évolution.</p>
                      </div>
                      <Button asChild variant="outline" className="mt-4">
                          <Link href="/status">En savoir plus <ArrowRight className="ml-2 h-4 w-4" /></Link>
                      </Button>
                  </div>
                  <div className="glass-card p-8 flex flex-col justify-between">
                      <div>
                          <div className="flex items-center gap-3 mb-3">
                              <Package className="h-6 w-6 text-primary" />
                              <h3 className="text-xl font-bold">Matériel en Précommande</h3>
                          </div>
                          <p className="text-muted-foreground mb-4">Réservez votre workstation et faites partie de notre première vague de production.</p>
                      </div>
                      <Button asChild variant="outline" className="mt-4">
                          <Link href="/status">Détails sur les précommandes <ArrowRight className="ml-2 h-4 w-4" /></Link>
                      </Button>
                  </div>
              </div>
            </AnimatedSection>
        </section>

        <section id="ai-configurator-section" className="my-24 md:my-32 container mx-auto px-4 md:px-6">
            <AnimatedSection>
                {xPhiProduct && (
                    <AiConfigurator product={xPhiProduct} onConfigSelect={handleAiConfigSelect} />
                )}
            </AnimatedSection>
        </section>

         <section className="container mx-auto px-4 md:px-6 mb-24 md:mb-32">
            <div className="text-center mb-16">
                 <h2 className="text-3xl md:text-4xl font-bold">Des plans pour chaque ambition</h2>
                 <p className="max-w-2xl mx-auto text-md text-muted-foreground mt-2">
                    Que vous exploriez une nouvelle idée ou que vous dirigiez un studio, nous avons l'offre qu'il vous faut.
                </p>
            </div>
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
             {plans.map((plan) => (
                <AnimatedSection key={plan.name}>
                    <div className={cn(
                        "glass-card h-full flex flex-col p-8 transition-all duration-300",
                        plan.isFeatured ? "border-primary/50 ring-2 ring-primary/30" : "hover:border-primary/30 hover:-translate-y-2"
                    )}>
                        <h3 className="text-2xl font-bold">{plan.name}</h3>
                        <p className="text-muted-foreground pt-1 min-h-[40px] flex-grow">
                            {plan.description}
                        </p>
                        <div className="pt-4 my-6">
                            <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                            {plan.priceDetails && <span className="text-base font-normal text-muted-foreground">{plan.priceDetails}</span>}
                        </div>
                         <ul className="space-y-3 text-foreground/90 flex-grow">
                            {plan.features.map((feature, i) => (
                               <li key={i} className="flex items-start gap-3 text-left">
                                <Check className={cn("h-5 w-5 shrink-0 mt-0.5", plan.isFeatured ? "text-primary" : "text-muted-foreground")} />
                                <span>{feature}</span>
                               </li>
                            ))}
                        </ul>
                        <div className="mt-8">
                            <Button variant={plan.isFeatured ? "default" : "outline"} className="w-full text-lg h-12 rounded-full" asChild>
                               <Link href={plan.href}>{plan.buttonText}</Link>
                            </Button>
                        </div>
                    </div>
                </AnimatedSection>
            ))}
          </div>
        </section>

        <section id="tools" className="my-24 md:my-32 container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Découvrez nos outils</h2>
              <p className="max-w-2xl mx-auto text-md text-muted-foreground mt-2">
                  Chaque outil est un expert dans son domaine, prêt à collaborer au sein de l'écosystème (X)OS.
              </p>
          </div>

          <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
                  {toolCategories.map((category) => (
                      <button
                          key={category.id}
                          onClick={() => setActiveCategory(category.id)}
                          className={cn(
                              "p-4 text-left rounded-xl border-2 transition-all duration-300",
                              "bg-card/95 hover:bg-card/25 dark:bg-card/80 dark:hover:bg-card/50",
                              "hover:shadow-2xl hover:shadow-primary/10 hover:backdrop-blur-xl",
                              activeCategory === category.id
                                  ? "shadow-accent/20 border-accent/50"
                                  : "border-border hover:border-primary/30"
                          )}
                      >
                          <h3 className="text-md font-semibold mb-1 text-foreground">{category.name}</h3>
                          <p className="text-xs text-muted-foreground">{category.description}</p>
                      </button>
                  ))}
              </div>

              <AnimatePresence mode="wait">
                  <motion.div
                      key={activeCategory}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                  >
                      {activeTools.map((tool) => (
                           <Link key={tool.href} href={tool.href}>
                              <div className="p-6 h-full flex flex-col transition-all duration-300 group rounded-2xl hover:-translate-y-1 bg-card/95 hover:bg-card/25 dark:bg-card/80 dark:hover:bg-card/50 border border-border hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 hover:backdrop-blur-xl">
                                  <div className="bg-accent/10 p-3 rounded-lg mb-4 w-fit border border-accent/20">
                                      <tool.icon className="h-6 w-6 text-accent" />
                                  </div>
                                  <h4 className="text-xl font-semibold mb-2 text-foreground">{tool.title}</h4>
                                  <p className="text-muted-foreground flex-grow mb-4 text-sm">{tool.description}</p>
                                  <div className="flex items-center text-sm font-medium text-accent mt-auto">
                                      Lancer l'outil <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                  </div>
                              </div>
                          </Link>
                      ))}
                  </motion.div>
              </AnimatePresence>
          </div>
        </section>

        <section id="community-hub" className="my-24 md:my-32 container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Plus qu'une plateforme, une communauté.</h2>
                <p className="max-w-2xl mx-auto text-md text-muted-foreground mt-2">
                    Partagez, apprenez et grandissez avec des créatifs du monde entier.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {ecosystemLinks.map((item) => (
                    <AnimatedSection key={item.href}>
                        <Link href={item.href} className="block group">
                           <div className="relative overflow-hidden rounded-2xl aspect-[4/3] glass-card">
                               <Image 
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    data-ai-hint={item.imageHint}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-6 text-white">
                                    <div className="p-2 bg-white/10 rounded-lg border border-white/20 mb-3 w-fit backdrop-blur-sm">
                                        <item.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold">{item.title}</h3>
                                    <p className="text-white/80 text-sm mt-1">{item.description}</p>
                                </div>
                           </div>
                        </Link>
                    </AnimatedSection>
                ))}
            </div>
        </section>

        <section id="final-cta" className="my-24 md:my-32 container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-8 items-center glass-card p-8 md:p-12 rounded-3xl">
                <div className="text-center md:text-left">
                    <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                        <MonitorPlay className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Essayez (X)OS en ligne.</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-xl md:mx-0 mx-auto">
                        Plongez dans notre environnement web interactif pour tester la puissance de nos outils IA, sans rien installer.
                    </p>
                    <Button size="lg" asChild className="rounded-full text-lg mt-8">
                        <Link href="/xos">
                            Lancer l'expérience web <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>

                <div className="text-center md:text-left">
                        <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                        <Download className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Passez à la vitesse supérieure.</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-xl md:mx-0 mx-auto">
                       Installez (X)OS sur votre machine pour libérer des performances inégalées et une créativité sans aucune limite.
                    </p>
                    <Button size="lg" variant="outline" asChild className="rounded-full text-lg mt-8">
                        <Link href="/download">
                            Télécharger l'OS <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>

      </main>
      <Footer />
    </>
  );
}

export default HomePageClient;

    