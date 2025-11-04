
'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { products, type Product } from '@/lib/products';
import { Button } from "@/components/ui/button";
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  X,
  Plus,
  Share2,
  Cpu,
  Layers,
  Gauge,
  HardDrive,
  Monitor,
  ScreenShare,
  Sparkles,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

/* --------------------------------- helpers ---------------------------------- */

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
};

const Section: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ children, className }) => (
  <section className={cn('container mx-auto px-4 md:px-6', className)}>{children}</section>
);

function parseIdsParam(sp: URLSearchParams): number[] {
  const raw = sp.get('ids') || '';
  return raw
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
    .map(n => Number(n))
    .filter(n => !Number.isNaN(n));
}

function setIds(router: ReturnType<typeof useRouter>, ids: number[]) {
  const q = new URLSearchParams();
  if (ids.length) q.set('ids', ids.join(','));
  const newUrl = `/compare?${q.toString()}`;
  router.replace(newUrl, { scroll: false });
}

/** renvoie un petit résumé "spec" à partir des features connues */
function extractSpecs(p: Product) {
  const text = `${(p.features ?? []).join(' ')} ${p.tagline ?? ''}`.toLowerCase();

  const matchNum = (re: RegExp) => (text.match(re)?.[0] ?? '').toUpperCase();
  const has = (s: string) => text.includes(s.toLowerCase());

  return {
    cpu: matchNum(/\b(\d{1,3}) ?c(œur|oeur|ores?)\b/i) || 'Haute performance',
    gpu: matchNum(/\b([1-8]) ?gpu\b/i) || (has('multi-gpu') ? 'Multi-GPU' : 'GPU pro'),
    ram: matchNum(/\b([0-9]+)\s?(tb|to|gb|go)\b/i) || (has('1.5 to') ? '1.5 To' : has('tb') ? 'Jusqu’à To' : 'Jusqu’à 1.5 To'),
    storage: matchNum(/\b(20|50|100|200)\s?(tb|to)\b/i) || 'NVMe 20→200 TB',
    displays: has('10 écrans') ? 'Jusqu’à 10×4K' : 'Multi-écrans',
    os: has('windows') || has('linux') || has('macos')
      ? ['Windows', has('linux') && 'Linux', has('macos') && 'macOS'].filter(Boolean).join(' · ')
      : 'Windows / Linux / macOS',
  };
}

/* ------------------------------- main page ---------------------------------- */

export default function ComparePage() {
  const router = useRouter();
  const sp = useSearchParams();
  
  const [numColumns, setNumColumns] = useState<number>(2);
  const [ids, setLocalIds] = useState<number[]>(() => parseIdsParam(new URLSearchParams(sp.toString())).slice(0, numColumns));
  
  useEffect(() => {
      const initialIds = parseIdsParam(new URLSearchParams(sp.toString()));
      const initialColumnCount = initialIds.length >=2 ? initialIds.length : 2;
      setNumColumns(initialColumnCount <= 4 ? initialColumnCount : 4);
      setLocalIds(initialIds.slice(0, initialColumnCount));
  }, [sp]);

  const updateIds = (next: number[]) => {
    const newIds = next.slice(0, numColumns);
    setLocalIds(newIds);
    setIds(router, newIds);
  };
  
  const handleSetNumColumns = (num: number) => {
    setNumColumns(num);
    updateIds(ids.slice(0, num));
  }

  const removeId = (id: number) => {
    const newIds = ids.filter(x => x !== id);
    if (newIds.length < 2) {
        setNumColumns(2);
    }
    updateIds(newIds);
  };

  const addId = (id: number) => {
    if (ids.includes(id)) return;

    let newIds = [...ids, id];
    if (newIds.length > numColumns) {
        // If we can expand the number of columns, do it
        if (numColumns < 4) {
            setNumColumns(numColumns + 1);
        } else {
            // Otherwise, replace the oldest item (first in the array)
            newIds = [...ids.slice(1), id];
        }
    } else if (newIds.length > numColumns) {
         setNumColumns(newIds.length);
    }
    
    setLocalIds(newIds);
    setIds(router, newIds);
  };
  
  const compared = useMemo(
    () => products.filter(p => ids.includes(p.id)),
    [ids]
  );

  const candidates = useMemo(
    () => products.filter(p => p.category === 'Matériel' && !ids.includes(p.id)),
    [ids]
  );

  return (
    <>
      <Header />
      <main className="flex-1">
          <Section className="pt-24 md:pt-36">
            <div className="flex items-center justify-between gap-3">
              <Link href="/store" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4" /> Boutique
              </Link>
                <div className="inline-flex items-center gap-2 p-1 rounded-full border border-border bg-background/50">
                {[2, 3, 4].map(num => (
                  <Button
                    key={num}
                    variant={numColumns === num ? "secondary" : "ghost"}
                    size="sm"
                    className="rounded-full"
                    onClick={() => handleSetNumColumns(num)}
                  >
                    {num} colonnes
                  </Button>
                ))}
              </div>
            </div>
          </Section>

          <Section className="py-8 md:py-12">
            <motion.div {...fadeIn} className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                Comparez vos instruments.
              </h1>
              <p className="text-muted-foreground mt-3 md:text-lg">
                Visualisez les différences de design, de puissance et de capacité — configurez ensuite en un clic.
              </p>
            </motion.div>
          </Section>
          
           {/* Grille visuelle des produits */}
          <Section className="py-8 md:py-12">
            <div className={cn('grid gap-6', `grid-cols-1 sm:grid-cols-2 lg:grid-cols-${numColumns}`)}>
              {compared.map(p => (
                <motion.div key={p.id} {...fadeIn} className="glass-card rounded-3xl overflow-hidden">
                  <div className="relative aspect-[4/3]">
                    <Image src={p.images?.[0] ?? '/images/placeholder.png'} alt={p.name} fill className="object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-semibold">{p.name}</h3>
                        <p className="text-sm text-muted-foreground">{p.tagline}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">À partir de</div>
                        <div className="text-lg font-semibold">{(p.price ?? 0).toLocaleString('fr-FR')}€</div>
                      </div>
                    </div>
                    <div className="mt-5 flex gap-2">
                      <Button asChild className="rounded-full"><Link href={`/store/${p.id}/configure`}>Configurer</Link></Button>
                      <Button asChild variant="outline" className="rounded-full"><Link href={`/store/${p.id}`}>Fiche <ArrowRight className="w-4 h-4 ml-1" /></Link></Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>

          <Section className="pb-20">
            <motion.div {...fadeIn} className="glass-card rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-[720px] w-full">
                  <thead>
                    <tr className="text-left text-sm border-b border-border/50">
                      <th className="w-48 p-4 md:p-5 text-muted-foreground">Caractéristiques</th>
                      {compared.map(p => (
                        <th key={p.id} className="p-4 md:p-5">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-7 rounded-md overflow-hidden border border-border">
                              <Image src={p.images?.[0] ?? '/images/placeholder.png'} alt={p.name} fill className="object-cover" />
                            </div>
                            <span className="font-medium">{p.name}</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-sm/6">
                    {[
                      { key: 'cpu', label: <span className="inline-flex items-center gap-2"><Cpu className="w-4 h-4" /> CPU</span> },
                      { key: 'gpu', label: <span className="inline-flex items-center gap-2"><Layers className="w-4 h-4" /> GPU</span> },
                      { key: 'ram', label: <span className="inline-flex items-center gap-2"><Gauge className="w-4 h-4" /> Mémoire</span> },
                      { key: 'storage', label: <span className="inline-flex items-center gap-2"><HardDrive className="w-4 h-4" /> Stockage</span> },
                      { key: 'displays', label: <span className="inline-flex items-center gap-2"><Monitor className="w-4 h-4" /> Écrans</span> },
                      { key: 'os', label: <span className="inline-flex items-center gap-2"><ScreenShare className="w-4 h-4" /> OS</span> },
                    ].map(row => (
                      <tr key={String(row.key)} className="border-t border-border/50">
                        <td className="p-4 md:p-5 text-muted-foreground">{row.label}</td>
                        {compared.map(p => {
                          const s = extractSpecs(p);
                          const val = (s as any)[row.key] || '—';
                          return (
                            <td key={p.id} className="p-4 md:p-5 font-medium">{val}</td>
                          );
                        })}
                      </tr>
                    ))}
                    <tr className="border-t border-border/50">
                      <td className="p-4 md:p-5 text-muted-foreground"><span className="inline-flex items-center gap-2"><Sparkles className="w-4 h-4" /> Points forts</span></td>
                      {compared.map(p => (
                        <td key={p.id} className="p-4 md:p-5">
                          <ul className="space-y-1">
                            {(p.features ?? []).slice(0, 3).map(f => (
                              <li key={f} className="text-foreground/90 flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 mt-1 text-primary/80 shrink-0"/> 
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </Section>

          <Section className="pb-24">
            <motion.div {...fadeIn} className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold">Élargir la comparaison ?</h2>
              <p className="text-muted-foreground">Ajoutez un autre instrument à la grille.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {candidates.slice(0, 8).map(p => (
                <button
                  key={p.id}
                  onClick={() => addId(p.id)}
                  disabled={ids.length >= 4 && !ids.includes(p.id)}
                  className="group glass-card rounded-2xl overflow-hidden text-left disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="relative aspect-[4/3]">
                    <Image src={p.images?.[0] ?? '/images/placeholder.png'} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                  </div>
                  <div className="p-4">
                    <div className="text-lg font-semibold">{p.name}</div>
                    <div className="text-muted-foreground text-sm">{p.tagline}</div>
                    <div className="mt-3 inline-flex items-center gap-2 text-sm text-accent">
                      <Plus className="w-4 h-4" /> Ajouter
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Section>
      </main>
      <Footer />
    </>
  );
}
