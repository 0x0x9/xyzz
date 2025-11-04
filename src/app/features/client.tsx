
'use client';

import React, { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Sparkles,
  Layers,
  Folder,
  Download,
  Users,
  MonitorPlay,
  Check,
  Heart,
  Cloud,
  ChevronRight as ChevronRightIcon,
  GitBranch,
  Package,
  Search,
  Image as ImageIconLucide,
  Telescope,
  Beaker,
  BarChart,
  Shield,
  Rocket,
  GraduationCap,
  Wand2,
  BookOpen,
  Film,
  Zap,
  CheckCircle,
  X,
  BrainCircuit,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import OriaAnimation from "@/components/ui/oria-animation";

const Section: React.FC<{ id?: string; className?: string; children?: React.ReactNode }> = ({ id, className = "", children }) => {
  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
        <div className="container mx-auto px-4 md:px-6">
            {children}
        </div>
    </section>
  );
};

const GlassCard = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => (
  <div className={cn("rounded-3xl border border-white/10 bg-black/5 backdrop-blur-xl shadow-lg p-8", className)}>
    {children}
  </div>
);

const NavDots = ({ sections }: { sections: { id: string; label: string }[] }) => {
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[60] hidden lg:flex flex-col gap-3">
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} className="group relative">
          <span className={cn(
            "block h-2.5 w-2.5 rounded-full transition-colors",
            active === s.id ? "bg-foreground" : "bg-foreground/30 group-hover:bg-foreground/60"
          )} />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 translate-x-full opacity-0 group-hover:opacity-100 text-xs whitespace-nowrap bg-background/80 border border-foreground/10 rounded-full px-3 py-1 ml-2 transition">
            {s.label}
          </span>
        </a>
      ))}
    </div>
  );
};

type Orb = {
  id: string;
  title: string;
  subtitle: string;
  text: string;
  media?: string;
  video?: string;
  icon: React.ElementType;
};

const ORB_ITEMS: Orb[] = [
  { id: "xos", title: "(X)OS", subtitle: "Flux Éternel", text: "Imaginez un espace où Windows, macOS et Linux ne sont plus des silos, mais des couleurs sur la palette d'un même artiste. (X)OS est cette toile, fusionnant les systèmes pour que vous puissiez utiliser le meilleur outil, au meilleur moment, sans jamais briser votre élan créatif.", icon: Layers, video: "https://www.youtube.com/embed/SqJGQ25sc8Q" },
  { id: "cloud", title: "(X)cloud", subtitle: "Omniprésent", text: "Ce n'est pas un disque dur dans le ciel, c'est le système nerveux de votre créativité. (X)cloud ne synchronise pas vos fichiers, il les rend omniprésents. Chaque modification est instantanément disponible partout, pour vous et votre équipe, comme une pensée partagée.", icon: Cloud, video: "https://www.youtube.com/embed/YUEb23FQVhA" },
  { id: "pulse", title: "Pulse", subtitle: "Cœur Uni", text: "Pulse est le cœur battant de vos projets. Plus qu'un simple outil de messagerie, c'est un flux intelligent où les conversations, les fichiers, les tâches et les suggestions de l'IA convergent pour former une conscience de projet unique et unifiée.", icon: Heart, video: "https://www.youtube.com/embed/ozGQ2q4l4ys" },
  { id: "light", title: "(X)Light", subtitle: "Oasis Créative", text: "Un environnement de concentration immersif. Coupez le bruit du monde numérique, plongez dans une ambiance visuelle et sonore inspirante, et retrouvez l'essence de votre créativité. Parfait pour le brainstorming et l'idéation.", icon: Sparkles, video: "https://www.youtube.com/embed/wLiwRGYaVnw" }
];

const OrbGrid = ({ onOpen }: { onOpen: (orb: Orb, rect: DOMRect | null, direction: string) => void }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
    {ORB_ITEMS.map((o, i) => {
      const Icon = o.icon;
      return (
        <motion.div
          key={o.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="group"
        >
          <button
            onClick={(e) => onOpen(o, (e.currentTarget as HTMLElement).getBoundingClientRect(), i % 2 === 0 ? 'left' : 'right')}
            className="flex flex-col items-start gap-3 p-6 rounded-3xl bg-foreground/5 border border-border/50 hover:scale-[1.02] transition-transform hover:border-primary/50 w-full"
          >
            <div className="w-12 h-12 rounded-lg grid place-items-center bg-gradient-to-tr from-primary/10 to-accent/10 text-primary border border-primary/20">
              <Icon className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="font-semibold text-lg">{o.title}</div>
              <div className="text-sm text-muted-foreground">{o.subtitle}</div>
            </div>
          </button>
        </motion.div>
      );
    })}
  </div>
);

const OrbModal = ({ orb, open, onClose, anchorRect, direction }: { orb: Orb | null; open: boolean; onClose: () => void; anchorRect?: DOMRect | null; direction?: string }) => {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const initialX = direction === 'left' ? -50 : direction === 'right' ? 50 : 0;

  return (
    <AnimatePresence>
      {open && orb && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 backdrop-blur-md bg-black/50"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ scale: 0.9, x: initialX, opacity: 0 }}
            animate={{ scale: 1, x: 0, opacity: 1 }}
            exit={{ scale: 0.9, x: initialX, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="relative z-50 max-w-5xl w-full rounded-3xl overflow-hidden glass-card p-0"
          >
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-auto">
                 {orb.video ? (
                  <iframe
                    className="w-full h-full object-cover"
                    src={`https://www.youtube.com/embed/${orb.video}?autoplay=1&mute=1&loop=1&playlist=${new URL(orb.video).pathname.split('/').pop()}&controls=0&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&enablejsapi=1`}
                    allow="autoplay; fullscreen; picture-in-picture; accelerometer; gyroscope; clipboard-write"
                    title={orb.title}
                  />
                ) : orb.media ? (
                  <Image src={orb.media} alt={orb.title} fill className="object-cover" />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-rose-500 to-violet-600" />
                )}
                <div className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs text-white border border-white/10">{orb.subtitle}</div>
              </div>
              <div className="p-12">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold">{orb.title}</h3>
                    <p className="text-muted-foreground mt-1">{orb.subtitle}</p>
                  </div>
                  <button onClick={onClose} className="text-muted-foreground hover:text-foreground text-xl leading-none">✕</button>
                </div>
                <div className="mt-6 text-foreground/80 leading-relaxed">{orb.text}</div>
                <div className="mt-6 flex gap-3">
                  <Button asChild>
                    <Link href={`/${orb.id.toLowerCase()}`}>En savoir plus</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/oria">Explorer Oria</Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


const creativeVisionSteps = [
    {
        icon: BookOpen,
        title: "Capturer l'Intention",
        description: "Ne laissez aucune idée s'échapper. Oria centralise tout, dès le premier murmure.",
    },
    {
        icon: Wand2,
        title: "Créer en Synergie",
        description: "(X)OS alloue les ressources, vos outils IA collaborent, et votre projet prend vie.",
    },
    {
        icon: Zap,
        title: "Livrer avec Impact",
        description: "Partagez votre œuvre avec le monde. Générez des pages de présentation, des exports pour les réseaux sociaux, ou connectez directement vos plateformes de monétisation."
    }
];

const OriaSection = () => (
  <Section id="oria" className="relative">
    <div className="max-w-6xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="glass-card p-10"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-semibold">Oria — intelligence d’intention</h3>
              <p className="mt-4 text-muted-foreground">Oria anticipe. Elle prépare les proxys, orchestre le rendu, propose une stratégie de diffusion, et adapte les ressources en temps réel.</p>
              <div className="mt-6 flex gap-3">
                <Button asChild className="rounded-full">
                  <Link href="/oria">Rencontrer Oria</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-square rounded-lg overflow-hidden border border-border/40">
                <div className="absolute inset-0 grid place-items-center">
                  <OriaAnimation className="w-48 h-48" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
    </div>
  </Section>
);

const CaseStudySplit = ({ id, title, body, src }: { id: string; title: string; body: string; src: string }) => {
  const embedUrl = src ? `https://www.youtube.com/embed/${src}?autoplay=1&mute=1&loop=1&playlist=${new URL(src).pathname.split('/').pop()}&controls=0&playsinline=1&modestbranding=1&rel=0` : '';
  return (
    <section id={id} className="relative py-32 text-foreground">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="grid md:grid-cols-2 gap-8 items-center"
        >
          <div>
            <h3 className="text-3xl md:text-5xl font-bold">{title}</h3>
            <p className="text-muted-foreground mt-4">{body}</p>
            <div className="pt-5">
              <Button asChild className="rounded-full">
                <Link href="/oria">Essayer sur mon projet</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-border/50 bg-foreground/[0.03]">
            <iframe className="absolute inset-0 w-full h-full" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" src={embedUrl} title={title} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MindSection = () => {
    return (
        <Section id="mind">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Mind Studio : Votre toile blanche.</h2>
                    <p className="mt-6 text-lg text-muted-foreground">
                        Mind est un environnement immersif où vos idées prennent forme.
                        Que vous soyez développeur, cinéaste, ou artiste, Mind Studio
                        vous fournit une suite d'outils pour prototyper et construire
                        votre vision, assisté par Oria.
                    </p>
                    <Button asChild size="lg" className="mt-8 rounded-full">
                        <Link href="/mind">
                            Explorer Mind Studio
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </motion.div>
                <motion.div
                    className="relative aspect-square"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <div className="absolute inset-0">
                         <OriaAnimation className="w-full h-full" />
                    </div>
                </motion.div>
            </div>
        </Section>
    );
};


const FinalCTASection = () => (
    <section className="container mx-auto px-4 md:px-6 text-center py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60">
                        Entrez dans l’univers (X)yzz.ai
                    </h2>
                     <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
                        Arrêtez de jongler entre les outils. Unifiez votre créativité et sentez la différence.
                    </p>
                     <Button asChild size="lg" className="mt-8 rounded-full">
                        <Link href="/xos">
                            Vivre l’expérience
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                 </motion.div>
    </section>
  );

// ============================================================================
// ============================= NEW SECTION ==================================
// ============================================================================

const xosNativeFeatures = [
    { icon: Layers, title: "Fusion Multi-OS", text: "Basculez entre Windows, Linux et macOS sans redémarrage." },
    { icon: Cpu, title: "Performance Brute", text: "Accès direct au matériel pour des rendus et calculs sans compromis." },
    { icon: Sparkles, title: "Interface Unifiée", text: "Un design épuré, centré sur la concentration et l'inspiration créative." },
];

const xosWebFeatures = [
    { icon: Wand2, title: "Oria Omniprésente", text: "Votre assistante IA pour orchestrer tous vos projets créatifs." },
    { icon: Zap, title: "Création Instantanée", text: "Accédez à toute la suite d'outils IA sans aucune installation." },
    { icon: Users, title: "Collaboration Fluide", text: "Partagez vos projets et travaillez en temps réel, où que vous soyez." },
];

const XOSSplitView = () => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const imageY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
    const splitProgress = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]); // 0=Native, 1=Web
    
    return (
        <Section id="xos-split" className="py-24 md:py-36">
            <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                    <motion.h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                        Deux mondes. <br />Une seule philosophie.
                    </motion.h2>
                    <p className="mt-6 text-lg md:text-xl text-muted-foreground">
                        Que vous soyez sur nos machines ou sur le web, l'expérience (X)OS est conçue pour amplifier votre créativité.
                    </p>
                </div>
                <div className="relative h-[60vh] rounded-3xl overflow-hidden glass-card p-2">
                    {/* Native OS Side */}
                    <motion.div 
                        className="absolute inset-0 p-8 flex flex-col justify-between"
                        style={{ opacity: useTransform(splitProgress, [0, 0.5], [1, 0]) }}
                    >
                        <div>
                            <h3 className="text-3xl font-bold">L'OS Natif</h3>
                            <p className="text-muted-foreground">La puissance à l'état pur.</p>
                        </div>
                        <div className="space-y-4">
                            {xosNativeFeatures.map(f => <div key={f.title} className="flex items-start gap-3 text-sm"><f.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" /><span><strong>{f.title}:</strong> {f.text}</span></div>)}
                        </div>
                    </motion.div>

                    {/* Web OS Side */}
                    <motion.div 
                        className="absolute inset-0 p-8 flex flex-col justify-between"
                        style={{ opacity: useTransform(splitProgress, [0.5, 1], [0, 1]) }}
                    >
                        <div>
                            <h3 className="text-3xl font-bold">L'Atelier Web</h3>
                            <p className="text-muted-foreground">La créativité sans limites.</p>
                        </div>
                        <div className="space-y-4">
                             {xosWebFeatures.map(f => <div key={f.title} className="flex items-start gap-3 text-sm"><f.icon className="h-5 w-5 text-accent mt-0.5 shrink-0" /><span><strong>{f.title}:</strong> {f.text}</span></div>)}
                        </div>
                    </motion.div>

                    {/* Splitting Line */}
                    <motion.div 
                        className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent"
                        style={{ left: useTransform(splitProgress, v => `${v * 100}%`) }}
                    />
                    
                    {/* Image Background */}
                    <motion.div className="absolute inset-0 -z-10" style={{ y: imageY }}>
                        <Image src="/images/features/xos-split.webp" alt="XOS Interface" fill className="object-cover opacity-20" />
                    </motion.div>
                </div>
            </div>
        </Section>
    );
};

// ============================================================================
// ====================== END NEW SECTION =====================================
// ============================================================================


export default function FeaturesClient() {
    const [activeOrb, setActiveOrb] = useState<Orb | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
    const [modalDirection, setModalDirection] = useState<string>('top');
    const scrollRef = useRef<HTMLDivElement>(null);

    const sections = [
        { id: "hero", label: "Intro" },
        { id: "workflow", label: "Workflow" },
        { id: "xos-split", label: "(X)OS" },
        { id: "mind", label: "Mind Studio" },
        { id: "environments", label: "Écosystème" },
        { id: "case-studies", label: "Cas d'Usage" }
    ];

    function openOrb(orb: Orb, rect: DOMRect | null, direction: string) {
        setAnchorRect(rect);
        setActiveOrb(orb);
        setModalDirection(direction);
        setModalOpen(true);
    }

    function closeOrb() {
        setModalOpen(false);
        setTimeout(() => setActiveOrb(null), 300);
    }
    
    return (
    <>
      <NavDots sections={sections} />
      <div className="space-y-24 md:space-y-32 text-foreground">
         <div id="hero" />
         <Section id="workflow" className="relative py-32">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60">Votre workflow, simplifié à l’essentiel.</h2>
                    <p className="text-xl text-muted-foreground mt-4 max-w-3xl mx-auto">Avec Oria, la puissance disparaît. Il ne reste que vos idées, et le chemin le plus direct pour les réaliser.</p>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {creativeVisionSteps.map((step, i) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                        >
                             <div className="glass-card p-8 h-full text-center">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 mb-6 mx-auto">
                                    <step.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-2xl font-semibold">{step.title}</h3>
                                <p className="mt-2 text-muted-foreground">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
          </Section>

          <XOSSplitView />
          
          <MindSection />

          <section id="environments" className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                        Une toile de fond invisible.
                    </h2>
                     <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
                        Nous ne créons pas des outils. Nous dessinons un environnement vivant où chaque composant libère le flux de la pensée.
                    </p>
                </div>
                <OrbGrid onOpen={openOrb} />
            </section>
          
          <OriaSection />
          
          <section id="case-studies" className="space-y-24">
              {caseStudies.map(study => (
                  <CaseStudySplit key={study.id} {...study} />
              ))}
          </section>
          
          <FinalCTASection />
      </div>
      <OrbModal orb={activeOrb} open={modalOpen} onClose={closeOrb} anchorRect={anchorRect} direction={modalDirection} />
    </>
  );
}

const caseStudies = [
  { id: "case1", title: "Clara, Réalisatrice", body: "Clara murmure ‘un court-métrage sous l’océan’. Oria esquisse un storyboard, compose une mélodie, et (X)motion crée le clip. En heures, pas en jours.", src: "https://www.youtube.com/embed/LqZ5vX0wQcM" },
  { id: "case2", title: "Léo, Designer", body: "Léo imagine un logo. (X)flux structure l’idée, (X)image génère des visuels, et Pulse unit son équipe. Un design né en une après-midi.", src: "https://www.youtube.com/embed/3m4p-zG_5A" },
];
