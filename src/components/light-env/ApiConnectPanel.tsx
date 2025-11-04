
'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function useLocalState<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  useEffect(() => { try { const raw = localStorage.getItem(key); if (raw) setV(JSON.parse(raw)); } catch {} }, [key]);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, setV] as const;
}

function Glass({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('rounded-2xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_18px_70px_rgba(0,0,0,0.35)]', className)}>
      {children}
    </div>
  );
}

export function ApiConnectPanel({
  open, onOpenChange
}: { open: boolean; onOpenChange: (v:boolean)=>void }) {
  const [conns, setConns] = useLocalState("light.apis", {
    stripe: false, gumroad: false, shopify: false, patreon: false,
    notion: false, figma: false, drive: false,
    openai: true, anthropic: false, gemini: false,
    runway: false, canva: false, sd: false,
  });

  const toggle = (k: keyof typeof conns) =>
    setConns((c:any)=>({ ...c, [k]: !c[k] }));

  const Group: React.FC<{title:string, children:React.ReactNode}> = ({title, children}) => (
    <div>
      <div className="text-xs uppercase tracking-wider text-white/60 mb-2">{title}</div>
      <div className="grid grid-cols-2 gap-2">{children}</div>
    </div>
  );

  const Cell: React.FC<{k:keyof typeof conns, label:string}> = ({k, label}) => (
    <button
      onClick={()=>toggle(k)}
      className={cn(
        "rounded-xl border px-3 py-2 text-left transition-all",
        conns[k] ? "border-white/40 bg-white/15" : "border-white/20 bg-white/5 hover:border-white/35"
      )}
    >
      <div className="font-medium text-sm">{label}</div>
      <div className="text-[11px] text-white/60">{conns[k] ? "Connecté" : "Non connecté"}</div>
    </button>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[55]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40" onClick={()=>onOpenChange(false)} />
          <div className="absolute left-1/2 top-14 w-[92%] max-w-4xl -translate-x-1/2">
            <Glass className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="text-lg font-semibold">API Connect</div>
                <Button size="sm" variant="secondary" onClick={()=>onOpenChange(false)}>Fermer</Button>
              </div>

              <div className="grid gap-6">
                <Group title="Commerce">
                  <Cell k="stripe" label="Stripe" />
                  <Cell k="gumroad" label="Gumroad" />
                  <Cell k="shopify" label="Shopify" />
                  <Cell k="patreon" label="Patreon" />
                </Group>
                <Group title="Organisation">
                  <Cell k="notion" label="Notion" />
                  <Cell k="figma" label="Figma" />
                  <Cell k="drive" label="Google Drive" />
                </Group>
                <Group title="IA Générative">
                  <Cell k="openai" label="OpenAI" />
                  <Cell k="anthropic" label="Anthropic" />
                  <Cell k="gemini" label="Google Gemini" />
                  <Cell k="runway" label="RunwayML" />
                  <Cell k="canva" label="Canva" />
                  <Cell k="sd" label="Stable Diffusion" />
                </Group>
              </div>

              <div className="mt-6 flex justify-end gap-2">
                <Button variant="ghost" onClick={()=>onOpenChange(false)}>Plus tard</Button>
                <Button onClick={()=>onOpenChange(false)}>Sauvegarder</Button>
              </div>
            </Glass>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
