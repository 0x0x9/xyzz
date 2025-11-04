

'use client';

import React, { useState, useRef, useCallback, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, Cpu, Sparkles, Film, Code, Bot, Wrench, Shield, Boxes, CheckCircle, MonitorPlay, Video, BrainCircuit, Fan, Box, Scaling, Link as LinkIcon, Zap, ZoomIn, X, Users, Cloud, Heart, Layers, GitBranch, BookOpen, Package, ShoppingCart, Paintbrush, Briefcase, Phone, MessageSquare, FileKey, View, Rocket, Beaker, Telescope, Workflow, Globe, Star, Check
} from 'lucide-react';

import type { Product } from '@/lib/products';
import { Button } from "@/components/ui/button";
import PerformanceChart from "@/components/ui/performance-chart";
import { AiConfigurator } from "@/components/ai-configurator";
import type { Configuration } from "@/components/ui/pc-configurator";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { products } from '@/lib/products';
import imageData from '@/lib/placeholder-images.json';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import GLTFViewer from "@/components/ui/gltf-viewer";
import OriaAnimation from "@/components/ui/oria-animation";

function NavDots() {
  const sections = [
    {id:"hero",label:"Intro"},
    {id:"why-xyzz",label:"Pourquoi"},
    {id:"compute-os",label:"Compute & OS"},
    {id:"oria",label:"Oria"},
    {id:"design",label:"Design"},
    {id:"3d-viewer",label:"Modèle 3D"},
    {id:"closeup",label:"De près"},
    {id:"performance",label:"Perf"},
    {id:"ports",label:"Connectique"},
    {id: "monitors", label: "Écrans 4K" },
    {id:"models",label:"Modèles"},
    {id:"freedom",label:"Évolutif"},
    {id:"faq",label:"FAQ"},
  ];
  const [active, setActive] = React.useState("hero");

  React.useEffect(()=> {
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting) setActive(e.target.id);
      });
    }, {rootMargin:"-40% 0px -50% 0px", threshold:0});
    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if(el) obs.observe(el);
    });
    return ()=>obs.disconnect();
  },[]);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[60] hidden lg:flex flex-col gap-3">
      {sections.map(s=>(
        <a key={s.id} href={`#${s.id}`} className="group relative">
          <span className={cn(
            "block h-2.5 w-2.5 rounded-full transition-colors",
            active===s.id ? "bg-foreground" : "bg-foreground/30 group-hover:bg-foreground/60"
          )}/>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 translate-x-full
                           opacity-0 group-hover:opacity-100 text-xs whitespace-nowrap bg-background/80
                           border border-foreground/10 rounded-full px-3 py-1 ml-2 transition">
            {s.label}
          </span>
        </a>
      ))}
    </div>
  );
}

function Section({ children, className, id }: { children: React.ReactNode, className?: string, id?: string }) {
    return (
      <section id={id} className={cn("relative container mx-auto px-4 md:px-6 py-24 md:py-36", className)}>
        {children}
      </section>
    );
}

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.4"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [30, 0]);
  return (
    <motion.div ref={ref} style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  );
}

const whyXyzzPoints = [
  { title: "Création Visuelle", desc: "Montage multicam 8K fluide, étalonnage précis et exports H.265/ProRes accélérés.", icon: Film },
  { title: "3D & Temps Réel", desc: "Viewports réactifs, baking réduit, exports USDZ/GLTF optimisés.", icon: Cpu },
  { title: "IA locale (Oria)", desc: "Entraînez & inférez en local grâce à Oria, notre IA intégrée & privée.", icon: Sparkles },
  { title: "Code & Compilation", desc: "Monorepos massifs, indexation rapide et builds accélérés.", icon: Code },
];

function PinnedCinematic({ title, subtitle, src }: {title:string; subtitle?:string; src:string}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0,1],[1,1.06]);
  const fade = useTransform(scrollYProgress, [0, 0.95, 1], [1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0,.2],[0,-20]);
  const textO = useTransform(scrollYProgress, [0,.2],[1,0]);

  return (
    <section ref={ref} id="hero" className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{scale, opacity:fade}}>
          <iframe
            className="w-full h-full"
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture; accelerometer; gyroscope; clipboard-write"
            src={src ? `${src}?autoplay=1&mute=1&loop=1&playlist=${new URL(src).pathname.split('/').pop()}&controls=0&playsinline=1&modestbranding=1&rel=0` : ''}
            title={title}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </motion.div>
        <motion.div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
          style={{y:textY, opacity:textO}}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white [text-shadow:0_4px_20px_rgba(0,0,0,0.5)]">
            Workstation
          </h1>
          {subtitle && <p className="text-white/80 max-w-3xl mt-3">{subtitle}</p>}
          <div className="pt-5">
            <Button asChild size="lg" className="rounded-full"><Link href="#ai-configurator-section">Configurer ma machine</Link></Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ComputeOSShowcase() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const titleO = useTransform(scrollYProgress, [0, .1], [0,1]);
  const subY   = useTransform(scrollYProgress, [0, .15], [16,0]);
  const stackY = useTransform(scrollYProgress, [.1, .5], [60,-10]);
  const stackS = useTransform(scrollYProgress, [.1, .5], [.92,1.06]);
  const glow   = useTransform(scrollYProgress, [.2, .6], [0,1]);
  const cardsO = useTransform(scrollYProgress, [.35,.65], [0,1]);
  const metricsO=useTransform(scrollYProgress, [.55,.9], [0,1]);

  const ramVal = useTransform(scrollYProgress, [.6,.9], [256,1536]); // GB
  const stoVal = useTransform(scrollYProgress, [.55,.9], [20,200]);  // TB
  const monVal = useTransform(scrollYProgress, [.6,.9], [4,10]);     // x
  
  const glowFilter = useTransform(glow, v => `blur(${20 * v + 10}px)`);

  const gpuY = (index: number) => useTransform(stackY, v => [0, -16, -32, -48][index] + v * 0.08 * (index + 1));
  const gpuS = (index: number) => useTransform(stackS, s => [1.0, 0.98, 0.96, 0.94][index] * s);

  return (
    <section id="compute-os" ref={ref} className="relative h-[260svh]">
      <div className="sticky top-0 min-h-svh overflow-hidden">
        <div className="absolute inset-0 bg-background" />
        <div aria-hidden className="absolute inset-0 opacity-15" style={{backgroundImage:"radial-gradient(hsla(var(--foreground)/0.06) 1px, transparent 1px)", backgroundSize:"12px 12px"}}/>

        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
          <motion.h2 style={{opacity:titleO}} className="text-4xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60">
            Choisissez votre monde.
          </motion.h2>
          <motion.p style={{y:subY}} className="text-muted-foreground mt-3 text-center max-w-3xl">
            Windows. Linux. macOS — <span className="text-foreground">pré-installé</span> et optimisé. Plusieurs GPU. Beaucoup de RAM. Jusqu’à <span className="text-foreground">200 TB</span>.
          </motion.p>

          <div className="relative w-full max-w-5xl mt-12">
            <motion.div style={{y:stackY, scale:stackS}} className="relative mx-auto aspect-[16/7] w-full rounded-[32px] border border-border/50 bg-foreground/5 backdrop-blur overflow-hidden">
              <motion.div style={{opacity:glow, filter: glowFilter}} className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[70%] h-24 bg-foreground/30 rounded-full"/>
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative w-[82%] max-w-4xl">
                  {[
                    {y:0,s:1.0,z:40,img:imageData.gpu.card_1.src},
                    {y:-16,s:0.98,z:30,img:imageData.gpu.card_2.src},
                    {y:-32,s:0.96,z:20,img:imageData.gpu.card_3.src},
                    {y:-48,s:0.94,z:10,img:imageData.gpu.card_4.src},
                  ].map((g,i)=>(
                    <motion.div key={i} className="absolute left-1/2 -translate-x-1/2"
                      style={{ y: gpuY(i), scale: gpuS(i), zIndex:g.z-i }}>
                      <div className="relative w-[720px] max-w-full h-[160px]">
                        <Image src={g.img} alt={`GPU ${i+1}`} fill className="object-contain drop-shadow-[0_12px_40px_rgba(0,0,0,0.6)]" data-ai-hint="graphics card"/>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="absolute top-4 right-4 text-xs text-foreground/60">Jusqu’à 4 GPU par station</div>
            </motion.div>
          </div>

          <motion.div style={{opacity:cardsO}} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-5xl">
            {[
              { name:"Windows 11 Pro", logo:"/images/os/windows.svg", note:"Suite vidéo, CAD, outils pro" },
              { name:"Linux Studio", logo:"/images/os/linux.svg",   note:"Compute, rendu, MLOps" },
              { name:"macOS (pré-installé)", logo:"/images/os/macos.svg", note:"Compat & création (selon modèle)" },
            ].map(os=>(
              <div key={os.name} className="rounded-3xl border border-border/50 bg-foreground/[0.04] p-5 backdrop-blur-md">
                <div className="relative h-10 w-full mb-2"><Image src={os.logo} alt={os.name} fill className="object-contain"/></div>
                <div className="text-foreground font-medium">{os.name}</div>
                <div className="text-foreground/70 text-sm">{os.note}</div>
              </div>
            ))}
          </motion.div>

          <motion.div style={{opacity:metricsO}} className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
            <Metric label="Mémoire vive" value={ramVal} suffix=" GB" caption="Jusqu’à 1,5 TB de RAM"/>
            <Metric label="Stockage interne" value={stoVal} suffix=" TB" caption="20 TB à 200 TB en NVMe"/>
            <Metric label="Écrans 4K" value={monVal} suffix="×" caption="Jusqu’à 10 écrans 4K"/>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value, suffix, caption }: { label: string; value: any; suffix: string; caption?: string }) {
  const roundedValue = useTransform(value, (v) => Math.round(v));
    return (
        <div className="rounded-3xl border border-border/50 bg-foreground/[0.04] p-6 text-center backdrop-blur-md">
            <div className="text-muted-foreground text-sm mb-1">{label}</div>
            <div className="text-5xl md:text-6xl font-semibold tracking-tight">
                <motion.span>{roundedValue}</motion.span>
                <span className="text-foreground/60">{suffix}</span>
            </div>
            {caption && <div className="text-foreground/60 text-xs mt-2">{caption}</div>}
        </div>
    );
}

function CloseupPinned() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const towerScale = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1.08, 1.12]);
  const towerY = useTransform(scrollYProgress, [0, 0.45, 1], [0, -50, -80]);
  const portsGlowOpacity = useTransform(scrollYProgress, [0.35, 0.6], [0, 1]);
  const explodeOpacity = useTransform(scrollYProgress, [0.6, 0.9], [0, 1]);
  const glowFilter = useTransform(
    portsGlowOpacity,
    v => `drop-shadow(0 0 24px hsla(var(--foreground-rgb), ${0.5 * v}))`
  );

  return (
    <section id="closeup" ref={ref} className="relative h-[240svh]">
      <div className="sticky top-0 min-h-svh grid place-items-center overflow-hidden bg-background">
        <div className="relative w-full max-w-6xl h-[70svh]">
          <motion.div style={{ scale: towerScale, y: towerY }} className="absolute inset-0 flex items-center justify-center text-8xl font-extrabold text-foreground/80">
            Workstations
          </motion.div>
          <motion.div className="absolute right-6 bottom-8 h-28 w-48"
            style={{ filter: glowFilter }}>
            <Image src={imageData.hardware.ports.src} alt="Connectique XYZZ" fill className="object-contain" data-ai-hint={imageData.hardware.ports.hint}/>
          </motion.div>
          <motion.div className="absolute inset-0 grid place-items-center" style={{ opacity: explodeOpacity }}>
            <div className="relative w-full h-full">
               <Image src="/images/shop/3-stations.png" alt="3 stations (X)yzz" fill className="object-contain" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProductShowcase() {
    const hardwareProducts = products.filter(p => ['(X)-φ (fi)', '(X)-α (alpha)', '(X)-π (pi)', '(X)-Ω (oméga)'].includes(p.name));
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
      target: targetRef,
      offset: ["start start", "end end"],
    });

    return (
        <section id="models" ref={targetRef} className="relative h-[300vh]">
            <div className="sticky top-0 grid h-screen w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
                <div className="relative flex h-full flex-col items-center justify-center">
                    {hardwareProducts.map((product, i) => {
                        const start = i / hardwareProducts.length;
                        const end = (i + 1) / hardwareProducts.length;
                        const opacity = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);

                        return (
                            <motion.div key={product.id} style={{ opacity }} className="absolute inset-0 p-8 flex flex-col justify-center text-center">
                                <h3 className="text-4xl md:text-5xl font-bold tracking-tight">{product.name}</h3>
                                <p className="mt-4 text-lg text-muted-foreground text-center">{product.tagline}</p>
                                <ul className="mt-6 space-y-2 max-w-sm mx-auto text-center">
                                    {(product.features ?? []).slice(0, 3).map(feature => (
                                        <li key={feature} className="flex items-center gap-3 justify-center">
                                            <CheckCircle className="h-5 w-5 text-primary"/>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button asChild size="lg" className="mt-8 rounded-full self-center"><Link href={`/store/${product.id}`}>Découvrir {product.name}</Link></Button>
                            </motion.div>
                        );
                    })}
                </div>
                
                <div className="relative hidden h-[80vh] w-full lg:block">
                    {hardwareProducts.map((product, i) => {
                        const start = i / hardwareProducts.length;
                        const end = (i + 1) / hardwareProducts.length;
                        const opacity = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
                        const scale = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0.95, 1, 1, 0.95]);

                        return (
                            <motion.div
                                key={product.id}
                                className="absolute inset-0 flex items-center justify-center"
                                style={{ opacity, scale }}
                            >
                                <div className="aspect-square w-full h-full max-w-[600px] max-h-[600px]">
                                   <GLTFViewer modelPath={product.modelPath} fallbackImage={product.images?.[0]} autoRotate />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function PerfStickyBars() {
  const KPIS = [
    { key: "ai", label: "IA / s (diffusion)", val: 6.4 },
    { key: "render", label: "Rendu 3D", val: 6.8 },
    { key: "video", label: "Montage vidéo", val: 7.7 },
    { key: "compile", label: "Compilation", val: 3.2 },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const opacity = useTransform(scrollYProgress, [0.15, 0.35], [0, 1]);

  return (
    <section ref={ref} className="relative h-[220svh]">
      <div className="sticky top-0 min-h-svh flex items-center bg-gradient-to-b from-background to-background/95">
        <motion.div style={{opacity}} className="w-full max-w-5xl px-6 mx-auto">
          <h3 className="text-3xl md:text-5xl font-semibold text-center mb-10">Jusqu’à × plus rapide</h3>
          <div className="grid gap-4">
            {KPIS.map(k => <KpiRow key={k.key} label={k.label} value={k.val} />)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function KpiRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="grid grid-cols-[12rem_1fr_5rem] items-center gap-4">
      <span className="text-muted-foreground text-sm md:text-base">{label}</span>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.min(value * 12, 100)}%` }}
        viewport={{ amount: 0.6, once: false }}
        transition={{ duration: 1.1 }}
        className="h-3 rounded-full bg-muted/30 overflow-hidden"
      >
        <div className="h-full w-full bg-foreground/80" />
      </motion.div>
      <motion.span initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-right font-mono">
        ×{value}
      </motion.span>
    </div>
  );
}

function PortsBlueprint() {
  const ports = [
    {x:"12%",y:"28%",label:"Thunderbolt 5"},
    {x:"22%",y:"28%",label:"Thunderbolt 5"},
    {x:"32%",y:"28%",label:"USB-C 20Gbps"},
    {x:"46%",y:"42%",label:"Ethernet 10G"},
    {x:"62%",y:"64%",label:"PCIe 5.0 x16"},
    {x:"78%",y:"56%",label:"Audio Pro"},
  ];
  return (
    <Section id="ports">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Connectivité Pro. Tout est prévu.</h2>
        <p className="text-muted-foreground mt-3">Thunderbolt 5, 10G, PCIe 5, NVLink — le panneau arrière, simplement.</p>
      </div>
      <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-border/50 bg-foreground/[0.03]">
        <Image src="/images/illu/x-fi-show.png" alt="Panneau de connectique"
               width={1600} height={900} className="w-full h-auto object-cover"/>
        {ports.map((p,i)=>(
          <div key={i} className="absolute group" style={{left:p.x, top:p.y}}>
            <div className="h-3 w-3 rounded-full bg-foreground/80 ring-2 ring-background/80" />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100
                            bg-background/90 border border-border/50 rounded-md px-2 py-1 text-xs whitespace-nowrap">
              {p.label}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function MonitorsMatrix() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset:["start 0.9","end 0.1"]});
  const k = useTransform(scrollYProgress,[0,1],[1,10]);
  const roundedK = useTransform(k, (latest) => Math.round(latest));

  return (
    <Section id="monitors">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-bold">Tout voir. Vraiment.</h2>
        <p className="text-muted-foreground mt-2">Jusqu’à 10 écrans 4K — votre studio, à plat.</p>
      </div>
      <div ref={ref} className="grid grid-cols-5 gap-3 max-w-5xl mx-auto">
        {Array.from({length:10}).map((_,i)=>(
          <motion.div key={i} initial={{opacity:0, scale:0.9}} whileInView={{opacity:1, scale:1}}
                      viewport={{once:true, amount:0.2}} transition={{duration:0.25, delay:i*0.03}}
                      className={cn("aspect-video rounded-xl border border-border/50 bg-foreground/[0.04]",
                        i>4 && "hidden md:block")}/>
        ))}
      </div>
      <div className="text-center text-sm text-muted-foreground mt-3">
        <motion.span>Jusqu’à </motion.span>
        <motion.span className="font-medium text-foreground">{roundedK}</motion.span>
        <motion.span> écrans 4K</motion.span>
      </div>
    </Section>
  );
}

function CreativeVision() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.2"] });
  const step1 = useTransform(scrollYProgress,[0,.2,.3],[1,1,.3]);
  const step2 = useTransform(scrollYProgress,[.3,.5,.6],[.3,1,.3]);
  const step3 = useTransform(scrollYProgress,[.6,.8,1],[.3,1,1]);
  return (
    <Section id="creative-vision">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-bold">Votre workflow, simplifié à l’essentiel.</h2>
        <p className="text-muted-foreground mt-2">Avec Oria, la puissance disparaît — il ne reste que vos idées.</p>
      </div>
      <div ref={ref} className="grid gap-6">
        <motion.div style={{opacity:step1}} className="rounded-3xl border border-border/50 bg-foreground/[0.03] p-6 md:p-10">
          <h3 className="text-2xl md:text-3xl font-semibold">Capturer</h3>
          <p className="text-muted-foreground mt-3">Imports, proxys, dossiers — Oria prépare le terrain.</p>
           <Button asChild variant="link" className="text-primary p-0 mt-2">
                <Link href="/oria">Découvrir Oria <ArrowRight className="w-4 h-4 ml-2"/></Link>
            </Button>
        </motion.div>
        <motion.div style={{opacity:step2}} className="rounded-3xl border border-border/50 bg-foreground/[0.03] p-6 md:p-10">
          <h3 className="text-2xl md:text-3xl font-semibold">Créer</h3>
          <p className="text-muted-foreground mt-3">Allocation GPU/RAM, caches NVMe — la fluidité par défaut.</p>
           <Button asChild variant="link" className="text-primary p-0 mt-2">
                <Link href="/oria">Découvrir Oria <ArrowRight className="w-4 h-4 ml-2"/></Link>
            </Button>
        </motion.div>
        <motion.div style={{opacity:step3}} className="rounded-3xl border border-border/50 bg-foreground/[0.03] p-6 md:p-10">
          <h3 className="text-2xl md:text-3xl font-semibold">Livrer</h3>
          <p className="text-muted-foreground mt-3">Exports parallèles, vérifications, archivage — vous validez, c’est livré.</p>
           <Button asChild variant="link" className="text-primary p-0 mt-2">
                <Link href="/oria">Découvrir Oria <ArrowRight className="w-4 h-4 ml-2"/></Link>
            </Button>
        </motion.div>
      </div>
    </Section>
  );
}

function CaseStudySplit({title, body, src}:{title:string; body:string; src:string}) {
  const embedUrl = src ? `${src}?autoplay=1&mute=1&loop=1&playlist=${new URL(src).pathname.split('/').pop()}&controls=0&playsinline=1&modestbranding=1&rel=0` : '';
  return (
    <Section id={title.toLowerCase().replace(/\s+/g,"-")}>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-3xl md:text-5xl font-bold">{title}</h3>
          <p className="text-muted-foreground mt-4">{body}</p>
          <div className="pt-5"><Button asChild className="rounded-full"><Link href="#ai-configurator-section">Essayer sur mon projet</Link></Button></div>
        </div>
        <div className="relative aspect-video rounded-3xl overflow-hidden border border-border/50 bg-foreground/[0.03]">
          <iframe className="absolute inset-0 w-full h-full" loading="lazy" allow="autoplay; fullscreen; picture-in-picture"
                  src={embedUrl}/>
        </div>
      </div>
    </Section>
  );
}

function VideoReelGrid({items}:{items:{title:string;src:string;caption?:string}[]}) {
  return (
    <Section id="reel">
      <div className="text-center mb-8"><h3 className="text-3xl md:text-5xl font-bold">Voir pour y croire.</h3></div>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((v,i)=>{
            const embedUrl = v.src ? `${v.src}?autoplay=1&mute=1&loop=1&playlist=${new URL(v.src).pathname.split('/').pop()}&controls=0&playsinline=1&modestbranding=1&rel=0` : '';
            return (
              <motion.figure key={i} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}}
                             transition={{duration:.5,delay:i*.05}}
                             className="group relative aspect-video overflow-hidden rounded-3xl border border-border/50 bg-foreground/[0.03]">
                <iframe className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-[1.01]"
                        loading="lazy" allow="autoplay; fullscreen; picture-in-picture"
                        src={embedUrl}/>
                <figcaption className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent text-white">
                  <div className="font-medium">{v.title}</div>
                  {v.caption && <div className="text-white/70 text-xs">{v.caption}</div>}
                </figcaption>
              </motion.figure>
            )
        })}
      </div>
    </Section>
  );
}

function FAQ() {
  const data = [
    {q:"Puis-je choisir l’OS pré-installé ?", a:"Oui, Windows, Linux ou macOS (selon modèle), optimisé par nos équipes."},
    {q:"Combien de GPU puis-je installer ?", a:"Jusqu’à 4 GPU selon la configuration, alimentation et châssis choisis."},
    {q:"Quelle capacité de stockage ?", a:"20 TB en standard, jusqu’à 200 TB NVMe modulaires."},
    {q:"Combien d’écrans ?", a:"Jusqu’à 10 écrans 4K."},
    {q:"Garantie & support ?", a:"Garantie 5 ans, pièces 10 ans, test 48h avant envoi."},
  ];
  const [open,setOpen]=React.useState<number|null>(0);
  return (
    <Section id="faq">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-8">Questions fréquentes</h2>
      <div className="max-w-3xl mx-auto">
        {data.map((it,i)=>(
          <div key={i} className="border-b border-border/50">
            <button onClick={()=>setOpen(open===i?null:i)}
              className="w-full text-left py-4 flex items-center justify-between">
              <span className="font-medium">{it.q}</span>
              <span className="text-sm text-muted-foreground">{open===i?"—":"+"}</span>
            </button>
            <AnimatePresence initial={false}>
              {open===i && (
                <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}
                            className="overflow-hidden pb-4 text-muted-foreground">
                  {it.a}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}

function TrustBadges() {
  const items = [
    "Garantie 5 ans", "Pièces 10 ans", "Assemblé & testé 48h", "Support pro"
  ];
  return (
    <div className="container mx-auto px-4 md:px-6 my-10">
      <div className="flex flex-wrap gap-2 justify-center">
        {items.map(b=>(
          <span key={b} className="text-xs rounded-full border border-border bg-background/50 px-3 py-1.5 backdrop-blur">{b}</span>
        ))}
      </div>
    </div>
  );
}

function TriOS() {
  const items = [
    { title: "Windows 11 Pro", desc: "Montage vidéo, suite logicielle pro, CAD.", logo: "/images/os/windows.svg" },
    { title: "Linux Studio", desc: "Rendu, compute, MLOps, pipelines 3D.", logo: "/images/os/linux.svg" },
    { title: "macOS (pré-installé)", desc: "Tests, compat & projets créa.", logo: "/images/os/macos.svg" },
  ];
  return (
    <Section id="multi-os" className="relative">
      <AnimatedSection className="text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Un noyau, plusieurs mondes.</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Windows. Linux. macOS. Démarrez, virtualisez, conteneurisez — au choix. XOS orchestre la magie.
        </p>
      </AnimatedSection>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {items.map((it, i) => (
          <motion.div key={it.title}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
            className="rounded-3xl border border-border/50 bg-foreground/[0.03] p-6 backdrop-blur-sm"
          >
            <div className="relative h-10 w-full mb-2"><Image src={it.logo} alt={it.title} fill className="object-contain"/></div>
            <div className="text-foreground font-medium">{it.title}</div>
            <div className="text-muted-foreground mt-1">{it.desc}</div>
          </motion.div>
        ))}
      </div>

      <div aria-hidden className="absolute inset-x-0 -bottom-44 h-44 bg-gradient-to-b from-transparent to-background/70 rounded-t-[3rem]" />
    </Section>
  );
}

function FreedomModularity() {
  const items = [
    { icon: Wrench, title: "Évolutive", desc: "Accès sans outils, pièces standard, upgrades facilités." },
    { icon: Boxes,  title: "Modulaire", desc: "CPU, GPU, stockage, réseau — tout peut grandir." },
    { icon: Shield, title: "Durable",   desc: "Matériaux premium, tests 48 h, garantie & pièces 10 ans." },
  ];
  return (
    <Section id="freedom" className="relative">
      <AnimatedSection className="text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Libres. Ouvertes. À votre rythme.</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Vos workstations vous appartiennent. Choisissez, remplacez, améliorez. Sans compromis.
        </p>
      </AnimatedSection>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <motion.div key={it.title}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
            className="rounded-3xl border border-border/50 bg-foreground/[0.03] p-6 text-center"
          >
            <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-foreground/10 grid place-items-center border border-border/50">
              <it.icon className="w-7 h-7 text-foreground/90" />
            </div>
            <div className="text-lg font-semibold">{it.title}</div>
            <div className="text-muted-foreground mt-1">{it.desc}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function OriaSectionHardware() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section ref={ref} id="oria" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
             <motion.div
                style={{ y }}
                className="absolute inset-0 z-0 bg-gradient-to-tr from-blue-900/40 via-purple-900/30 to-rose-900/40"
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-40"
                >
                    <source src="/videos/oria.mp4" type="video/mp4" />
                </video>
            </motion.div>

            <motion.div style={{ y }} className="relative z-10 px-6 max-w-4xl">
                <Card className="glass-card bg-black/30 backdrop-blur-xl border-white/20 p-8 md:p-12">
                     <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                       <OriaAnimation className="w-full h-full"/>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">Ici, c'est Oria.</h2>
                    <p className="mt-4 text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
                        Oria n'est pas qu'une IA locale. C'est l'intelligence d'intention qui optimise votre machine, anticipe vos besoins et orchestre vos workflows entre les OS.
                    </p>
                    <div className="mt-8">
                        <Button size="lg" asChild className="rounded-full">
                            <Link href="/oria">Découvrir Oria</Link>
                        </Button>
                    </div>
                </Card>
            </motion.div>
        </section>
    );
}

function XOS() {
  const features = [
    ["Spaces", "Profils par usage (Vidéo / 3D / IA / Dev)."],
    ["Continuity", "Handoff de projets & presets entre machines XYZZ."],
    ["Orchestration", "Démarrage Windows/Linux, virtualisation macOS, conteneurs."],
  ];
  return (
    <Section id="xos" className="relative">
      <AnimatedSection className="text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">XOS — la scène de création unifiée.</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Un bureau minimaliste, des services puissants. Vous créez — XOS orchestre.
        </p>
      </AnimatedSection>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map(([t, d], i) => (
          <motion.div key={t as string}
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-3xl border border-border/50 bg-foreground/[0.04] p-6 backdrop-blur-md"
          >
            <div className="text-foreground font-medium">{t}</div>
            <div className="text-muted-foreground mt-1">{d}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function ThermalCard({ image, hint, title, desc }: { image: string; hint?: string; title: string; desc: string }) {
  return (
    <div className="relative h-[70vh] min-h-[520px] flex items-center justify-center text-center overflow-hidden rounded-3xl border border-border/50 bg-foreground/[0.03]">
      <motion.div className="absolute inset-0" style={{ scale: 1.08 }}>
        <Image src={image} alt="" fill className="object-cover" data-ai-hint={hint} />
        <div className="absolute inset-0 bg-black/45" />
      </motion.div>
      <AnimatedSection className="relative z-10 text-white max-w-md px-8">
        <h3 className="text-3xl md:text-4xl font-semibold">{title}</h3>
        <p className="mt-4 text-lg text-white/85">{desc}</p>
      </AnimatedSection>
    </div>
  );
}

export default function HardwareClient() {
  const router = useRouter();
  const { toast } = useToast();
  const xPhiProduct = products.find(p => p.name === '(X)-φ (fi)');

  const handleAiConfigSelect = (newConfig: Configuration, modelName: string, modelId: number) => {
    const params = new URLSearchParams({
      cpu: newConfig.cpu,
      gpu: newConfig.gpu,
      ram: newConfig.ram,
      storage: newConfig.storage,
    });
    toast({ title: `Redirection vers ${modelName}`, description: "Nous vous redirigeons vers la page du produit recommandé avec votre configuration." });
    router.push(`/store/${modelId}?${params.toString()}`);
  };
  
    const performanceData = [
        { name: '(X)-φ (fi)', 'Rendu 3D (Cycles)': 142, 'Compilation de code (LLVM)': 135, 'Simulation IA (PyTorch)': 155 },
        { name: 'Mac Pro (M4 Ultra)', 'Rendu 3D (Cycles)': 100, 'Compilation de code (LLVM)': 110, 'Simulation IA (PyTorch)': 95 },
        { name: 'PC Haut de Gamme (RTX 4090)', 'Rendu 3D (Cycles)': 115, 'Compilation de code (LLVM)': 100, 'Simulation IA (PyTorch)': 110 },
    ];


  return (
    <>
      <main className="bg-background text-foreground overflow-x-clip">
        <NavDots />
        
        <PinnedCinematic
          title="Workstation"
          subtitle="Oria ajuste. Vous créez. XYZZ disparaît derrière vos idées."
          src="https://www.youtube.com/embed/ozGQ2q4l4ys"
        />

        <Section id="vision">
          <AnimatedSection>
            <div className="text-center grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div>
                <h3 className="text-2xl font-bold">Puissance</h3>
                <p className="text-muted-foreground mt-2">CPU jusqu’à 96 cœurs, 4 GPU AI, 1,5 To de mémoire.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Ouverture multi-OS</h3>
                <p className="text-muted-foreground mt-2">Boot, VM, conteneurs. Windows, Linux, macOS (virt).</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Énergie maîtrisée</h3>
                <p className="text-muted-foreground mt-2">Jusqu’à −40 % pour une puissance équivalente.</p>
              </div>
            </div>
          </AnimatedSection>
        </Section>
        
        <Section id="why-xyzz">
        <AnimatedSection>
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              Vos projets, sans compromis.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              (X)yzz est pensé pour les pipelines modernes : montage 8K, scènes 3D complexes, entraînement et inférence locale. Vous passez moins de temps à attendre, plus à livrer.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyXyzzPoints.map((p, i) => (
              <div key={i}>
                <div className="glass-card p-6 md:p-8 flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 mb-6">
                    <p.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{p.title}</h3>
                  <p className="text-muted-foreground text-base flex-grow">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </Section>
        
        <div aria-hidden className="relative h-20 -mt-16"><div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent to-background" /></div>
        
        <ComputeOSShowcase />
        <CreativeVision />
        
        <section id="design" className="relative bg-background text-foreground">
          <Section className="py-24 md:py-32">
            <AnimatedSection>
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                  Design industriel. Forme = Fonction.
                </h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                  Alliage monocoque, flux d’air calculé, finitions microbrossées. Maintenabilité de niveau studio.
                </p>
              </div>
            </AnimatedSection>
          </Section>
        </section>

        <Section id="3d-viewer">
            <AnimatedSection>
                 <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Explorez sous tous les angles.</h2>
                    <p className="text-muted-foreground mt-3">Manipulez le modèle 3D de la station (X)-φ pour en apprécier chaque détail.</p>
                </div>
                <div className="h-[70vh] max-h-[600px] w-full max-w-4xl mx-auto">
                    <GLTFViewer modelPath={xPhiProduct?.modelPath} fallbackImage={xPhiProduct?.images[0]} autoRotate />
                </div>
            </AnimatedSection>
        </Section>

        <CloseupPinned />
        
        <div aria-hidden className="relative h-24 -mb-24"><div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-transparent to-background" /></div>
        
        <PortsBlueprint />
        <MonitorsMatrix />

        <CaseStudySplit
          title="Montage 8K, sans attente."
          body="Imports, proxys, étalo, export. Une ligne. Un souffle."
          src="https://www.youtube.com/embed/ozGQ2q4l4ys"
        />

        <VideoReelGrid items={[
          {title:"Archviz en temps réel", src:"https://www.youtube.com/embed/ozGQ2q4l4ys", caption:"4×GPU, viewports fluides"},
          {title:"Rendu IA local", src:"https://www.youtube.com/embed/ozGQ2q4l4ys", caption:"Diffusion & fine-tuning chez vous"},
          {title:"Timeline 8K", src:"https://www.youtube.com/embed/ozGQ2q4l4ys", caption:"Caches NVMe + RAM massive"},
          {title:"Workflow (X)OS", src:"https://www.youtube.com/embed/ozGQ2q4l4ys", caption:"Profils & continuité"},
        ]}/>
        
        <Section className="text-center" id="performance">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              Des résultats mesurables.
            </h2>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Mesures internes sur projets représentatifs. Les gains varient selon la configuration et vos workflows.
            </p>
          </AnimatedSection>
        </Section>

        <PerfStickyBars />

        <Section id="performance-chart" className="pt-0">
          <AnimatedSection className="mt-4">
            <PerformanceChart data={performanceData} />
          </AnimatedSection>
        </Section>
        
        <div aria-hidden className="relative h-20 -mt-16"><div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent to-background" /></div>

        <OriaSectionHardware />
        
        <section id="thermal-silence" className="relative bg-background text-foreground">
          <Section className="py-24 md:py-32">
            <AnimatedSection className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                Silence calculé.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                Double boucle liquide, flux laminaire inversé, &lt;40 dB sous charge. Performance soutenue, bruit contenu.
              </p>
            </AnimatedSection>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <ThermalCard
                image={imageData.features.cooling_system.src}
                hint={imageData.features.cooling_system.hint}
                title="Froid quand il faut. Silencieux quand vous créez."
                desc="Refroidissement liquide sub-ambiant pour tenir la pleine puissance, sans distraction."
              />
              <ThermalCard
                image={imageData.features.chassis_open.src}
                hint={imageData.features.chassis_open.hint}
                title="Conçue pour évoluer."
                desc="Accès sans outils, composants standards, upgrades simples — l’investissement qui dure."
              />
            </div>
          </Section>
        </section>

        <Section id="connectivity">
          <AnimatedSection className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Connectivité Pro. Tout est prévu.</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Jusqu’à 8× Thunderbolt 5, Ethernet 10G, PCIe 5.0, NVLink. Branchez vos écrans HDR, vos baies NVMe et vos réseaux IA.
            </p>
          </AnimatedSection>
        </Section>
        
        <TriOS />
        <XOS />
        <FreedomModularity />

        <section id="ai-configurator-section" className="my-24 md:my-32 container mx-auto px-4 md:px-6">
            <AnimatedSection>
                {xPhiProduct && (
                    <AiConfigurator product={xPhiProduct} onConfigSelect={handleAiConfigSelect} />
                )}
            </AnimatedSection>
        </section>

        <ProductShowcase />
        
        <Section className="text-center mt-16">
          <AnimatedSection>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Explorez toute la gamme.
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild className="rounded-full text-lg">
                <Link href="/store">Voir la boutique <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </AnimatedSection>
        </Section>

        <TrustBadges />

        <FAQ />

        <footer className="container mx-auto px-4 md:px-6 pb-20 -mt-4 text-center text-xs text-muted-foreground">
          * Certaines caractéristiques peuvent varier selon le modèle. Données de performance indicatives.
        </footer>
      </main>
    </>
  );
}

    