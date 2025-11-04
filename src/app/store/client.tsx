
'use client';

import React, { useMemo, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { products, type Product } from '@/lib/products';
import { AiConfigurator } from '@/components/ai-configurator';
import type { Configuration } from '@/components/ui/pc-configurator';
import { ProductCard } from '@/components/product-card';
import { cn } from '@/lib/utils';
import {
  ArrowRight,
  CheckCircle,
  SlidersHorizontal,
  Search,
  X,
  Eye,
  GitCompare,
  LayoutGrid,
  Rows,
  ShoppingCart
} from 'lucide-react';
import GLTFViewer from '@/components/ui/gltf-viewer';
import { useCart } from '@/hooks/use-cart-store';
import { getDefaultConfig } from '@/components/ui/pc-configurator';

/* -----------------------------------------------------------
  Helpers
----------------------------------------------------------- */

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: 'easeOut' }
};

const Section: React.FC<React.PropsWithChildren<{ className?: string, id?: string }>> = ({ children, className, id }) => (
  <section id={id} className={cn("container mx-auto px-4 md:px-6", className)}>{children}</section>
);

/* -----------------------------------------------------------
  HERO (sobre – respecte le header déjà en place)
----------------------------------------------------------- */

const ShopHero: React.FC = () => (
  <section className="pt-24 md:pt-36 pb-10 text-center">
  </section>
);

/* -----------------------------------------------------------
  Filtres premium
----------------------------------------------------------- */

type FilterState = {
  q: string;
  os: string[];
  gpu: string[];
  stock: string[];
  sort: 'popular' | 'priceAsc' | 'priceDesc' | 'name';
  dense: boolean; // vue dense/grille
};

const OS_OPTIONS = ["Windows", "Linux", "macOS (pré-install)"];
const GPU_OPTIONS = ["1 GPU", "2 GPU"];
const STOCK_OPTIONS = ["20 TB", "50 TB", "100 TB", "200 TB"];


const ToggleChip: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={cn(
      "px-3 py-1.5 rounded-full border text-sm transition-all",
      active
        ? "bg-primary/20 text-primary border-primary/30"
        : "bg-background/50 border-border/80 hover:border-border"
    )}
  >
    {children}
  </button>
);

const FilterBar: React.FC<{
  state: FilterState;
  setState: (s: FilterState) => void;
  onClear: () => void;
}> = ({ state, setState, onClear }) => {
  const [isFilterPanelOpen, setFilterPanelOpen] = useState(false);

  const toggleList = (key: 'os'|'gpu'|'stock', value: string) => {
    const arr = state[key] as string[];
    setState({ ...state, [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value] });
  };

  const pills = [
    ...state.os.map(v => ({ k: 'os' as keyof FilterState, v })),
    ...state.gpu.map(v => ({ k: 'gpu' as keyof FilterState, v })),
    ...state.stock.map(v => ({ k: 'stock' as keyof FilterState, v })),
  ];

  return (
    <div className="mb-12">
        <div className="flex items-center justify-between">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              Nos Workstations
            </h2>
          <Button variant="outline" onClick={() => setFilterPanelOpen(o => !o)}>
            <SlidersHorizontal className="w-4 h-4 mr-2"/>
            Filtrer
          </Button>
        </div>
        <AnimatePresence>
            {isFilterPanelOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: 'auto', opacity: 1, marginTop: '2rem' }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    className="overflow-hidden"
                >
                    <div className="glass-card p-4 rounded-2xl">
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                        <div className="relative flex-1 min-w-[220px] md:min-w-[300px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                            value={state.q}
                            onChange={(e) => setState({ ...state, q: e.target.value })}
                            placeholder="Rechercher une machine…"
                            className="w-full pl-9 pr-3 h-10 rounded-xl bg-background/50 border border-border outline-none focus:border-primary/50 transition"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground hidden md:inline">Trier par</span>
                            <select
                            value={state.sort}
                            onChange={(e) => setState({ ...state, sort: e.target.value as FilterState['sort'] })}
                            className="h-10 rounded-xl bg-background/50 border border-border px-3 text-sm outline-none focus:border-primary/50"
                            >
                            <option value="popular">Pertinence</option>
                            <option value="priceAsc">Prix : croissant</option>
                            <option value="priceDesc">Prix : décroissant</option>
                            <option value="name">Nom</option>
                            </select>
                        </div>
                        <div className="ml-auto hidden md:flex items-center rounded-xl border border-border overflow-hidden bg-background/50">
                            <button
                            onClick={() => setState({ ...state, dense: false })}
                            className={cn("px-3 py-2 text-sm flex items-center gap-2", !state.dense ? "bg-accent/10" : "hover:bg-accent/5")}
                            aria-pressed={!state.dense}
                            >
                            <LayoutGrid className="w-4 h-4" /> Confort
                            </button>
                            <Separator orientation="vertical" className="h-6" />
                            <button
                            onClick={() => setState({ ...state, dense: true })}
                            className={cn("px-3 py-2 text-sm flex items-center gap-2", state.dense ? "bg-accent/10" : "hover:bg-accent/5")}
                            aria-pressed={state.dense}
                            >
                            <Rows className="w-4 h-4" /> Dense
                            </button>
                        </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm">
                            <div className="font-semibold text-muted-foreground">GPU:</div>
                            {GPU_OPTIONS.map(o => <ToggleChip key={o} active={state.gpu.includes(o)} onClick={() => toggleList('gpu', o)}>{o}</ToggleChip>)}
                            <Separator orientation="vertical" className="h-6 hidden md:block" />
                            <div className="font-semibold text-muted-foreground">Stockage:</div>
                            {STOCK_OPTIONS.map(o => <ToggleChip key={o} active={state.stock.includes(o)} onClick={() => toggleList('stock', o)}>{o}</ToggleChip>)}

                            {pills.length > 0 && (
                                <Button variant="ghost" size="sm" onClick={onClear} className="ml-auto">Réinitialiser</Button>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  );
};


/* ----------------------------- QUICK LOOK modal ------------------------------ */

const QuickLook: React.FC<{
  product: any | null;
  onClose: () => void;
  onCompareAdd: (id: number) => void;
}> = ({ product, onClose, onCompareAdd }) => (
  <AnimatePresence>
    {product && (
      <motion.div
        className="fixed inset-0 z-50"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative z-10 max-w-5xl mx-auto mt-16 p-6 md:p-8"
        >
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="flex items-start justify-between gap-4 p-6 bg-background/50">
                <div className="text-left">
                  <h3 className="text-2xl md:text-3xl font-bold">{product.name}</h3>
                  <p className="text-muted-foreground">{product.tagline}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full flex-shrink-0">
                  <X className="w-5 h-5" />
                </Button>
              </div>
            <div className="grid md:grid-cols-2 gap-6 p-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                  <Image src={product.images?.[0] ?? "/images/placeholder.png"} alt={product.name} fill className="object-cover" />
                </div>
                <div className="space-y-4">
                  <div className="space-y-3">
                    {(product.features ?? []).slice(0, 6).map((f: string) => (
                      <div key={f} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-foreground/90">{f}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-3 border-t border-border mt-4">
                    <Button asChild className="rounded-full"><Link href={`/store/${product.id}`}>Configurer</Link></Button>
                    <Button asChild variant="outline" className="rounded-full"><Link href={`/store/${product.id}`}>En savoir plus</Link></Button>
                    <Button variant="secondary" className="rounded-full" onClick={() => onCompareAdd(product.id)}>
                      <GitCompare className="w-4 h-4 mr-2" /> Comparer
                    </Button>
                  </div>
                </div>
              </div>

              {product.images?.length > 1 && (
                <div className="px-6 pb-6 flex gap-2 overflow-x-auto">
                  {product.images.slice(1, 8).map((img: string, idx: number) => (
                    <div key={idx} className="relative w-40 h-28 rounded-xl overflow-hidden border border-border shrink-0">
                      <Image src={img} alt={`${product.name} ${idx}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

/* ----------------------------- COMPARE drawer light -------------------------- */

const CompareDrawer: React.FC<{ selected: number[]; onRemove: (id: number) => void; }> = ({ selected, onRemove }) => {
  const selectedProducts = products.filter(p => selected.includes(p.id));
  if (selected.length === 0) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <div className="rounded-2xl border border-border/50 bg-background/50 backdrop-blur p-3 md:p-4 shadow-lg">
        <div className="flex items-center gap-3">
          {selectedProducts.map(p => (
            <div key={p.id} className="flex items-center gap-2 rounded-xl border border-border bg-background px-2 py-1">
              <div className="relative w-10 h-7 rounded-md overflow-hidden">
                <Image src={p.images?.[0] ?? "/images/placeholder.png"} alt={p.name} fill className="object-cover" />
              </div>
              <span className="text-sm">{p.name}</span>
              <button onClick={() => onRemove(p.id)} className="text-muted-foreground hover:text-foreground">×</button>
            </div>
          ))}
          <Button asChild size="sm" className="rounded-full">
            <Link href={`/compare?ids=${selected.join(',')}`}>Comparer maintenant</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

/* ----------------------------- CROSS-SELL / Explorer ------------------------- */

const ExploreMore: React.FC<{ title?: string }> = ({ title = "Vous aimerez aussi" }) => {
  const picks = useMemo(() => products.filter(p => p.category !== 'Matériel').slice(0, 6), []);
  return (
    <Section className="py-16 md:py-24">
      <motion.div {...fadeIn} className="text-center mb-8">
        <h3 className="text-2xl md:text-3xl font-semibold">{title}</h3>
        <p className="text-muted-foreground">Logiciels, accessoires et outils pour compléter votre setup.</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {picks.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </Section>
  );
};

/* -----------------------------------------------------------
  MAIN
----------------------------------------------------------- */

export default function StoreClient() {
  const router = useRouter();
  const { toast } = useToast();
  const { addItem } = useCart();


  const hardwareProducts = products.filter(p => p.category === 'Matériel');
  const softwareProducts = products.filter(p => p.category === 'Logiciel');
  const accessoryProducts = products.filter(p => p.category === 'Accessoire');
  const xPhiProduct = products.find(p => p.name === '(X)-φ (fi)');

  const [filters, setFilters] = useState<FilterState>({
    q: '',
    os: [],
    gpu: [],
    stock: [],
    sort: 'popular',
    dense: false
  });
  const [quickLook, setQuickLook] = useState<any | null>(null);
  const [compare, setCompare] = useState<number[]>([]);

  const handleAddToCart = (product: Product) => {
    const productToAdd = { 
        ...product, 
        image: product.images[0],
        configuration: getDefaultConfig(product) ?? undefined
    };
    addItem(productToAdd);
    toast({
      title: "Ajouté au panier !",
      description: `"${product.name}" a été ajouté à votre panier.`,
    });
  };

  const clearAll = () => {
    setFilters({
      q: '',
      os: [],
      gpu: [],
      stock: [],
      sort: 'popular',
      dense: filters.dense, // Keep view mode
    });
  };

  const filteredHardware = useMemo(() => {
    const text = (s: string) => s?.toLowerCase() ?? '';
    const matchesAll = (p: any, arr: string[], field: 'features' | 'tagline' | 'description' | 'specs') => {
      const sourceText = Array.isArray(p[field]) 
        ? text(p[field].join(' ')) 
        : typeof p[field] === 'object' && p[field] !== null
        ? text(Object.values(p[field]).join(' '))
        : text(p[field]);

      return arr.every(token => sourceText.includes(token.toLowerCase()));
    };

    let out = hardwareProducts.filter(p => {
      const qOK = !filters.q || text(p.name + ' ' + p.tagline + ' ' + (p.features ?? []).join(' ')).includes(filters.q.toLowerCase());
      const gpuOk = filters.gpu.length === 0 || matchesAll(p, filters.gpu, 'features');
      const stockOk = filters.stock.length === 0 || matchesAll(p, filters.stock, 'specs');
      return qOK && gpuOk && stockOk;
    });

    switch (filters.sort) {
      case 'name':
        out = out.slice().sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'priceAsc':
        out = out.slice().sort((a, b) => (a.price ?? 0) - (a.price ?? 0)); break;
      case 'priceDesc':
        out = out.slice().sort((a, b) => (b.price ?? 0) - (a.price ?? 0)); break;
      default: /* popular */ break;
    }
    return out;
  }, [hardwareProducts, filters]);


  const handleAiConfigSelect = (newConfig: Configuration, modelName: string, modelId: number) => {
    const params = new URLSearchParams({
      cpu: newConfig.cpu, gpu: newConfig.gpu, ram: newConfig.ram, storage: newConfig.storage,
    });
    toast({ title: `Redirection vers ${modelName}`, description: "Nous vous redirigeons vers la page du produit recommandé avec votre configuration." });
    router.push(`/store/${modelId}?${params.toString()}`);
  };

  const toggleCompare = (id: number) => setCompare(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <>
      <ShopHero />

      <Section id="workstations" className="py-14 md:py-20 space-y-10">
        
        <FilterBar state={filters} setState={setFilters} onClear={clearAll} />

        <div className={cn("grid gap-6", filters.dense ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "space-y-12")}>
          {filteredHardware.map((product, i) => (
             <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
             >
              {filters.dense ? (
                  <ProductCard product={product} />
              ) : (
                <div
                  className={cn(
                    "grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 items-center rounded-3xl p-6 md:p-8 overflow-hidden",
                    "glass-card",
                    i % 2 !== 0 && "md:[&>*:first-child]:order-last"
                  )}
                >
                  <div className="relative aspect-square rounded-2xl overflow-hidden border border-border">
                    <GLTFViewer modelPath={product.modelPath} fallbackImage={product.images?.[0]} autoRotate />
                    <button
                      onClick={() => setQuickLook(product)}
                      className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-black/40 backdrop-blur text-sm hover:bg-black/60 transition"
                    >
                      <Eye className="w-4 h-4" /> Aperçu
                    </button>
                    <div className="absolute top-3 right-3 text-right">
                        <div className="p-2 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10">
                            <div className="text-xs text-white/70">À partir de</div>
                            <div className="text-lg font-semibold text-white">{product.price.toLocaleString('fr-FR')}€</div>
                        </div>
                    </div>
                  </div>

                  <div className="text-center md:text-left">
                    <h3 className="text-3xl md:text-5xl font-bold">{product.name}</h3>
                    <p className="text-lg text-muted-foreground mt-3">{product.tagline}</p>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(product.features ?? []).slice(0, 6).map((feature: string) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-primary" />
                          <span className="text-foreground/90 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3 justify-center md:justify-start">
                        <Button
                            size="lg"
                            className="rounded-full"
                            onClick={() => handleAddToCart(product)}
                        >
                            <ShoppingCart className="mr-2 h-5 w-5" />
                            Acheter
                        </Button>
                      <Button asChild variant="outline" size="lg" className="rounded-full">
                        <Link href={`/store/${product.id}`}>Configurer <ArrowRight className="ml-2 h-4 w-4" /></Link>
                      </Button>
                      <Button variant="secondary" className="rounded-full" onClick={() => toggleCompare(product.id)}>
                        <GitCompare className="w-4 h-4 mr-2" /> Comparer
                      </Button>
                    </div>

                    <div className="mt-5 text-sm text-muted-foreground">
                      Envie de comparer ? <Link className="underline underline-offset-4 hover:text-foreground" href="#workstations">Voir la gamme complète</Link>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
        
         {filteredHardware.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl">
                <p className="text-muted-foreground">Aucune workstation ne correspond à vos filtres.</p>
                <Button variant="ghost" onClick={clearAll} className="mt-4">Réinitialiser les filtres</Button>
            </div>
         )}
      </Section>

      <CompareDrawer selected={compare} onRemove={(id) => setCompare(prev => prev.filter(x => x !== id))} />

      <Section id="ai-configurator-section" className="py-16 md:py-24">
        {xPhiProduct && <AiConfigurator product={xPhiProduct} onConfigSelect={handleAiConfigSelect} />}
      </Section>

      <Section id="xos-pro" className="py-16 md:py-24">
        <motion.div {...fadeIn} className="glass-card rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="p-8 md:p-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-sm text-primary">Nouveau</div>
              <h2 className="text-3xl md:text-4xl font-bold mt-4">(X)OS Pro</h2>
              <p className="text-muted-foreground mt-2">La suite complète pour les créatifs exigeants.</p>
              <ul className="mt-6 space-y-3">
                {[
                  "Accès illimité aux experts IA",
                  "1 To de stockage (X)cloud",
                  "Collaboration en temps réel",
                  "Support prioritaire"
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex gap-3">
                <Button asChild className="rounded-full"><Link href="/subscribe">Choisir (X)OS Pro</Link></Button>
                <Button asChild variant="outline" className="rounded-full"><Link href="/features">Découvrir les fonctionnalités</Link></Button>
              </div>
            </div>
            <div className="relative min-h-[380px] md:min-h-full border-t md:border-t-0 md:border-l border-border/50">
              <Image src="/images/store/xos-pro.webp" alt="(X)OS Pro" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
          </div>
        </motion.div>
      </Section>
      
      <Section className="py-16 md:py-24">
        <motion.div {...fadeIn} className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-semibold">Accessoires & Logiciels</h3>
          <p className="text-muted-foreground">Complétez votre écosystème.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...accessoryProducts, ...softwareProducts].map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Section>

      <ExploreMore />

      <QuickLook
        product={quickLook}
        onClose={() => setQuickLook(null)}
        onCompareAdd={(id) => { setQuickLook(null); toggleCompare(id); }}
      />
    </>
  );
}
