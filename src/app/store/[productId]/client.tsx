

'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft, ChevronRight, ShoppingCart, CheckCircle, Cpu, Layers, Sparkles, Zap, ArrowRight, Bot, MonitorPlay, ShoppingBag
} from 'lucide-react';

import type { Product } from '@/lib/products';
import { Button } from "@/components/ui/button";
import { PCConfigurator, type Configuration, getDefaultConfig } from "@/components/ui/pc-configurator";
import { useCart } from "@/hooks/use-cart-store";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import OriaAnimation from "@/components/ui/oria-animation";
import GLTFViewer from "@/components/ui/gltf-viewer";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";


const Section = React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<"section">
>(({className, ...props}, ref) => (
    <section ref={ref} className={cn("py-16 md:py-24", className)} {...props} />
));
Section.displayName = "Section";

const PinnedCinematic = ({ title, subtitle, videoId }: { title: string; subtitle?: string; videoId?: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const opacity = useTransform(scrollYProgress, [0, 0.5, 0.8], [1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

    return (
        <section ref={ref} id="hero" className="relative h-[120vh]">
            <div className="sticky top-0 h-screen overflow-hidden">
                <motion.div style={{ opacity, scale }} className="absolute inset-0">
                    <div className="absolute inset-0">
                        {videoId && (
                             <div className="absolute inset-0 w-full h-full aspect-video">
                                <iframe
                                    className="w-full h-full"
                                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId.split('?')[0]}&controls=0&showinfo=0&autohide=1&wmode=transparent`}
                                    title={title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                             </div>
                        )}
                        <div className="absolute inset-0 bg-black/40" />
                    </div>
                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.7)' }}>
                            {title}
                        </h1>
                        {subtitle && <p className="text-white/80 max-w-3xl mt-3 text-lg" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>{subtitle}</p>}
                         <div className="pt-5">
                            <Button asChild size="lg" className="rounded-full"><Link href="#configurator">Configurer ma machine</Link></Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const VisionSection = ({ product }: { product: Product }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const contentOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.8, 1], [0, 1, 1, 0]);
  const contentY = useTransform(scrollYProgress, [0.1, 0.4], [30, 0]);

  const visionPoints = [
    { title: "Puissance Brute", desc: "Multi-GPU, CPU surcadencés. Pour les workflows les plus exigeants.", icon: Cpu },
    { title: "Multi-OS Natif", desc: "(X)OS fusionne Windows, Linux & macOS. La fluidité absolue.", icon: Layers },
    { title: "Intelligence Oria", desc: "Une IA qui apprend de vous pour optimiser chaque tâche.", icon: Sparkles },
  ];

  return (
    <div ref={ref} className="h-[150vh] relative">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ opacity: contentOpacity, y: contentY }} className="w-full">
            <Section className="py-0">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Une machine. Un OS. Une expérience.</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                        La fusion parfaite du matériel et du logiciel, conçue pour une créativité sans friction.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl w-full mx-auto">
                    <div className="md:col-span-1">
                        <div className="relative aspect-square">
                            <Image src={product.images[0]} alt={product.name} fill className="object-contain" data-ai-hint={product.hint} />
                        </div>
                    </div>
                    <div className="md:col-span-1 grid grid-cols-1 gap-6">
                        {visionPoints.map(p => (
                            <div key={p.title} className="flex items-start gap-4">
                                <div className="mt-1 p-3 bg-primary/10 rounded-lg border border-primary/20">
                                    <p.icon className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg">{p.title}</h4>
                                    <p className="text-muted-foreground">{p.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>
        </motion.div>
      </div>
    </div>
  );
};


const ConfiguratorSection = ({ product, initialConfig, onConfigChange }: { 
    product: Product, 
    initialConfig: Configuration | null,
    onConfigChange: (config: Configuration, newPrice: number) => void,
}) => {
  return (
    <section id="configurator" className="py-16 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start container mx-auto px-4 md:px-6">
            <div className="md:sticky top-28">
                <ViewerTabs product={product} />
            </div>
            <div>
                {product.configurable ? (
                    <PCConfigurator product={product} onConfigChange={onConfigChange} initialConfig={initialConfig ?? undefined} />
                ) : (
                    <div>Configuration non disponible pour ce produit.</div>
                )}
            </div>
        </div>
    </section>
  );
};

const OriaSection = () => (
    <Section>
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative aspect-square">
                <OriaAnimation className="w-full h-full" />
            </div>
            <div className="space-y-4 text-center md:text-left">
                <h2 className="text-4xl font-bold tracking-tight">Oria. Intelligence d’intention.</h2>
                <p className="text-muted-foreground text-lg">
                    Oria anticipe. Elle prépare les proxys pour votre montage, orchestre les rendus en arrière-plan, propose une stratégie de diffusion pour votre création et adapte les ressources de votre machine en temps réel.
                </p>
                <div className="pt-2">
                    <Button asChild variant="outline">
                        <Link href="/oria">Rencontrer Oria <ChevronRight className="h-4 w-4 ml-2"/></Link>
                    </Button>
                </div>
            </div>
        </div>
    </Section>
);

const XOSSection = () => (
    <Section>
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-video rounded-3xl overflow-hidden glass-card">
                 <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/SqJGQ25sc8Q?autoplay=1&mute=1&loop=1&playlist=SqJGQ25sc8Q&controls=0&showinfo=0"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                ></iframe>
            </div>
            <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight">XOS. L'âme de la machine.</h2>
                <p className="text-muted-foreground text-lg">
                    (X)OS n'est pas juste un système d'exploitation, c'est un chef d'orchestre. Il alloue dynamiquement la puissance de la station (X)-φ là où vous en avez besoin, fusionne les environnements Windows et Linux, et intègre Oria au cœur de votre workflow.
                </p>
                <div className="pt-2">
                    <Button asChild variant="outline">
                        <Link href="/download">Découvrir (X)OS <ChevronRight className="h-4 w-4 ml-2" /></Link>
                    </Button>
                </div>
            </div>
        </div>
    </Section>
);

const ViewerTabs = ({ product }: { product: Product }) => {
  const [tab, setTab] = useState<'3d' | 'images'>(product.modelPath ? '3d' : 'images');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const modelPath = product.modelPath;
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <Button variant={tab === '3d' ? 'secondary' : 'ghost'} onClick={() => setTab("3d")} disabled={!modelPath} className="rounded-full">3D</Button>
        <Button variant={tab === 'images' ? 'secondary' : 'ghost'} onClick={() => setTab("images")} className="rounded-full">Images</Button>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          {tab === "images" ? (
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-border/80">
              <Image src={product.images[0]} alt={product.name} fill className="object-contain p-4" />
            </div>
          ) : (
            <div className="aspect-square"><GLTFViewer modelPath={modelPath} fallbackImage={product.images?.[0]} autoRotate /></div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};


const StickyBuyBar = ({ name, tagline, total, onAdd }: { name: string; tagline?: string; total: number; onAdd: () => void }) => {
  return (
    <div className="sticky bottom-4 z-40 mx-auto max-w-4xl mb-4">
      <div className="rounded-full border border-border/40 bg-background/50 backdrop-blur p-3 md:p-4 shadow-lg flex items-center gap-4">
        <div>
            <div className="font-semibold">{name}</div>
            {tagline && <div className="text-xs text-muted-foreground hidden sm:block">{tagline}</div>}
        </div>
        <div className="ml-auto text-sm text-muted-foreground">Total</div>
        <div className="text-lg font-semibold">{total.toFixed(2)}€</div>
        <Button onClick={onAdd} className="rounded-full">
          <ShoppingCart className="w-4 h-4 mr-2" /> Ajouter
        </Button>
      </div>
    </div>
  );
};

const ExploreSection = ({ currentProduct }: { currentProduct: Product }) => {
    const otherProducts = products.filter(p => p.category === 'Matériel' && p.id !== currentProduct.id).slice(0, 3);
    
    return (
        <Section>
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Explorer d'autres modèles</h2>
                <p className="text-muted-foreground mt-2">Comparez avec le reste de la gamme pour trouver votre machine idéale.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {otherProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
             <div className="text-center mt-12">
                <Button asChild variant="outline">
                    <Link href={`/compare?ids=${currentProduct.id},${otherProducts.map(p => p.id).join(',')}`}>
                        Comparer la gamme <ArrowRight className="ml-2 h-4 w-4"/>
                    </Link>
                </Button>
            </div>
        </Section>
    );
};


export default function ProductClient({ product }: { product: Product }) {
    const sp = useSearchParams();
    const { toast } = useToast();
    const { addItem } = useCart();
    
    const getInitialConfig = useCallback(() => {
        const cpu = sp.get('cpu');
        const gpu = sp.get('gpu');
        const ram = sp.get('ram');
        const storage = sp.get('storage');
        const base = getDefaultConfig(product);
        if (!base) return null;

        if (cpu && gpu && ram && storage) {
        return { cpu, gpu, ram, storage } as Configuration;
        }
        return base;
    }, [sp, product]);

    const [configuration, setConfig] = useState<Configuration | null>(getInitialConfig());
    const [totalPrice, setTotalPrice] = useState(product.price);

    useEffect(() => {
        if (product) {
            setTotalPrice(product.price);
        }
    }, [product]);

    const handleConfigChange = (newConfig: Configuration, newPrice: number) => {
        setConfig(newConfig);
        setTotalPrice(newPrice);
    };
    
    const handleAddToCart = useCallback(() => {
        if (!product) return;
        const conf = configuration ?? getDefaultConfig(product);
        if (!conf) {
            toast({variant: 'destructive', title: 'Erreur', description: 'Configuration invalide.'});
            return;
        }
        addItem({
        ...product,
        price: totalPrice,
        configuration: conf,
        image: product.images[0],
        });
        toast({ title: "Ajouté au panier", description: `"${product.name}" a été ajouté à votre panier.` });
    }, [product, configuration, totalPrice, addItem, toast]);
    
    if (product.category === 'Logiciel') {
        return (
            <main className="flex-1">
                <section className="py-28 text-center">
                <div className="max-w-3xl mx-auto">
                    <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-6"><Layers className="h-10 w-10 text-primary" /></div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">{product.name}</h1>
                    <p className="mt-4 text-lg md:text-xl text-muted-foreground">{product.tagline}</p>
                    <div className="mt-8 flex flex-col items-center gap-4">
                    <p className="text-4xl font-bold">{product.price?.toFixed(2)}€</p>
                    <div className="flex gap-3">
                        <Button size="lg" className="rounded-full" onClick={handleAddToCart}><ShoppingCart className="mr-2 h-5 w-5" /> Acheter</Button>
                        <Button variant="outline" size="lg" className="rounded-full" asChild><Link href="/subscribe">S'abonner</Link></Button>
                    </div>
                    </div>
                </div>
                </section>
            </main>
        );
    }

    return (
        <main className="flex-1">
            <div className="space-y-16 md:space-y-24">
                <PinnedCinematic title={product.name} subtitle={product.tagline} videoId={product.videos?.[0]?.id}/>
                <ConfiguratorSection product={product} initialConfig={configuration} onConfigChange={handleConfigChange} />
                <VisionSection product={product} />
                <OriaSection />
                <XOSSection />
                <ExploreSection currentProduct={product} />
            </div>
            <StickyBuyBar name={product.name} tagline={product.tagline} total={totalPrice} onAdd={handleAddToCart} />
        </main>
    );
}
