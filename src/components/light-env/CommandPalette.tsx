
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppConfig } from '@/lib/apps-config';

const environments = [
    { id: 'goto_xos', label: 'Ouvrir (X)OS' },
    { id: 'goto_cloud', label: 'Ouvrir (X)cloud' },
    { id: 'goto_chat', label: 'Ouvrir Pulse' },
]

export function CommandPalette({
  open,
  onOpenChange,
  onRun,
  apps = []
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onRun: (cmd: string) => void;
  apps?: Partial<AppConfig>[];
}) {
  const [q, setQ] = useState("");

  const staticItems = [
    { id: "ambience", label: "Changer d’ambiance…" },
    { id: "mute", label: "Activer/désactiver le son" },
    { id: "oria", label: "Ouvrir Oria (Inspiration)" },
    { id: "work", label: "Ouvrir Travail (Tâches & Brief)" },
    { id: "timer_15", label: "Démarrer Focus 15 min" },
    { id: "timer_30", label: "Démarrer Focus 30 min" },
    { id: "timer_60", label: "Démarrer Focus 60 min" },
    { id: "api", label: "Ouvrir API Connect" },
    { id: "dock", label: "Ouvrir le Dock Projets" },
  ];

  const appItems = apps.map(app => ({
      id: `open_${app.id}`,
      label: `Ouvrir ${app.name}`
  }));
  
  const allItems = [...appItems, ...staticItems, ...environments];

  const filtered = allItems.filter(i =>
    i.label.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
          <div className="relative w-full max-w-xl mx-auto">
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="p-3 border-b border-white/10">
                <input
                  autoFocus
                  value={q}
                  onChange={e => setQ(e.target.value)}
                  placeholder="Que voulez-vous faire ?"
                  className="w-full bg-transparent outline-none text-white placeholder:text-white/60"
                />
              </div>
              <div className="max-h-72 overflow-auto">
                {filtered.map(i => (
                  <button
                    key={i.id}
                    onClick={() => { onRun(i.id); onOpenChange(false); }}
                    className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors"
                  >
                    {i.label}
                  </button>
                ))}
                {filtered.length === 0 && (
                  <div className="px-4 py-6 text-white/60 text-sm">Aucune action.</div>
                )}
              </div>
              <div className="px-4 py-2 text-xs text-white/50 border-t border-white/10">Astuce : ⌘/Ctrl + K</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
