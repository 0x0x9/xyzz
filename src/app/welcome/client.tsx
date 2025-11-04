'use client';

import React, { useState, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, Cpu, Code, Paintbrush, Film, Music, MonitorPlay, Download, CheckCircle, Folder } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import imageData from '@/lib/placeholder-images.json';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const features = [
    {
      title: "Un OS, Trois Mondes",
      description: "Basculez instantanément entre Windows, macOS et Linux. Profitez du meilleur de chaque système, sans redémarrage, sans compromis.",
      icon: Layers,
      videoId: "wLiwRGYaVnw"
    },
    {
      title: "IA au Coeur du Système",
      description: "Oria, notre IA, est intégrée nativement pour optimiser vos workflows, automatiser les tâches et vous suggérer des idées créatives.",
      icon: Sparkles,
      videoId: "crtsXQdtqbw"
    },
    {
      title: "Performances Brutes",
      description: "(X)OS exploite la pleine puissance de votre machine pour des rendus et compilations ultra-rapides.",
      icon: Cpu,
      videoId: "YUEb23FQVhA"
    },
    {
      title: "Fichiers omniprésents",
      description: "(X)Cloud rend vos assets omniprésents — plus de synchronisation casse-pieds, juste vos fichiers là où ils servent.",
      icon: Folder,
      videoId: "ozGQ2q4l4ys"
    }
];

const whoIsItFor = [
    {
        title: "Développeurs",
        description: "Un environnement unifié pour coder, compiler et débugger sur tous les systèmes.",
        icon: Code,
        image: imageData.features.developer.src,
    },
    {
        title: "Designers",
        description: "Passez de Figma à After Effects sans friction, avec une gestion des couleurs centralisée.",
        icon: Paintbrush,
        image: imageData.features.professional.src,
    },
    {
        title: "Vidéastes",
        description: "Montez en 8K, profitez des rendus accélérés par IA et partagez vos exports en un clic.",
        icon: Film,
        image: imageData.features.interface_1.src,
    },
    {
        title: "Musiciens",
        description: "Composez avec vos VST Windows préférés tout en bénéficiant de la stabilité de macOS pour l'audio.",
        icon: Music,
        image: imageData.features.interface_2.src,
    },
];

const Section = ({ children, className, id }: { 
  children: React.ReactNode; 
  className?: string; 
  id?: string 
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.7"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.3, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [30, 0]);

  return (
    <motion.section 
      ref={ref}
      id={id}
      style={{ opacity, y }}
      className={cn("py-24 sm:py-32 md:py-40 relative", className)}
    >
      {children}
    </motion.section>
  );
};

const AnimatedSection = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.6"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [0.95, 1]), {
    stiffness: 150,
    damping: 20
  });

  return (
    <motion.div ref={ref} style={{ opacity, scale }} className={className}>
      {children}
    </motion.div>
  );
};

function EnhancedHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);

  return (
    <div 
      ref={ref} 
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div 
        style={{ y: yBg }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/90" />
        <iframe
          src="https://www.youtube.com/embed/SqJGQ25sc8Q?autoplay=1&mute=1&loop=1&controls=0&playlist=SqJGQ25sc8Q"
          className="w-full h-full object-cover scale-150"
          title="background-video"
        />
      </motion.div>

      <motion.div 
        style={{ y: yText }}
        className="relative z-10 px-4 text-center space-y-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-background/80 backdrop-blur-lg px-6 py-2 rounded-full border"
        >
          <span className="h-2 w-2 bg-primary rounded-full animate-pulse" />
          <span className="text-sm">Version 2.0 disponible</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
          <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
            (X)OS
          </span>
        </h1>

        <motion.p 
          className="text-xl md:text-2xl text-foreground/90 max-w-2xl mx-auto font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          L'interface ultime entre votre créativité et le matériel
        </motion.p>

        <div className="flex justify-center gap-4 mt-8">
          <Button 
            asChild 
            size="lg"
            className="rounded-full pl-6 pr-8 backdrop-blur-sm bg-background/80 group"
          >
            <Link href="#pricing">
              <span>Explorer les offres</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </motion.div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="h-6 w-4 rounded-full border flex justify-center p-1 mb-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-2 h-2 rounded-full bg-muted-foreground"
          />
        </div>
        <span className="text-xs text-muted-foreground">Défiler pour découvrir</span>
      </motion.div>
    </div>
  );
}

function StickyScrollSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end']
  });

  return (
    <div ref={targetRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        <AnimatePresence>
          {features.map((feature, i) => {
            const start = i / features.length;
            const end = (i + 1) / features.length;
            
            const opacity = useTransform(scrollYProgress, 
              [start === 0 ? 0 : start - 0.05, start, start + 0.1, end - 0.1, end], 
              [0, 1, 1, 1, 0]
            );

            const featureY = useTransform(scrollYProgress, 
              [start, start + 0.05], 
              [50, 0]
            );

            return (
              <motion.div
                key={feature.title + i}
                style={{ opacity, y: featureY }}
                className="absolute inset-0 w-full h-full"
              >
                <div className="absolute inset-0">
                  <iframe
                    src={`https://www.youtube.com/embed/${feature.videoId}?autoplay=1&mute=1&loop=1&playlist=${feature.videoId.split('?')[0]}&controls=0&showinfo=0&autohide=1&wmode=transparent`}
                    title={feature.title}
                    className="w-full h-full object-cover scale-150"
                    loading="lazy"
                  ></iframe>
                  <div className={`absolute inset-0 bg-gradient-to-b ${feature.color}`}></div>
                </div>
                <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-8">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 mb-6 backdrop-blur-sm"
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <motion.h2 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-4xl md:text-6xl font-bold tracking-tight mb-4 [text-shadow:0_4px_20px_rgba(0,0,0,0.3)]"
                  >
                    {feature.title}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-lg md:text-xl text-white/80 max-w-2xl [text-shadow:0_2px_10px_rgba(0,0,0,0.2)]"
                  >
                    {feature.description}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function WelcomeClient() {
  const [activeTab, setActiveTab] = useState('features');

  return (
    <>
      <Header />
      <main>
        <EnhancedHero />
        <StickyScrollSection />

        <Section id="audience">
          <AnimatedSection>
            <div className="text-center container mx-auto px-6 lg:px-8">
              <motion.h2 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-4xl md:text-6xl font-bold tracking-tight"
              >
                Conçu pour transformer votre flux de travail
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto md:text-xl"
              >
                Découvrez comment (X)OS s'adapte à vos besoins spécifiques
              </motion.p>
            </div>
          </AnimatedSection>
  
          <AnimatedSection>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 container mx-auto px-6 lg:px-8">
              {whoIsItFor.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-background rounded-2xl border overflow-hidden group"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-all duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                    <div className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur rounded-lg">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </Section>
        
        <Section className="py-32 bg-gradient-to-br from-primary/5 to-cyan-400/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center bg-background rounded-2xl border p-12 shadow-xl relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl" />
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Prêt à révolutionner votre <span className="text-primary">expérience</span> numérique ?
              </h2>
              
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Téléchargez (X)OS et découvrez le futur aujourd'hui
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg" className="rounded-full gap-2">
                  <Link href="/download">
                    Télécharger gratuitement
                    <Download className="h-4 w-4" />
                  </Link>
                </Button>
                
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href="/demo">
                    Voir la démo en ligne
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}