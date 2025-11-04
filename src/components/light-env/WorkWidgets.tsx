
'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

function Glass({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('rounded-2xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_18px_70px_rgba(0,0,0,0.35)]', className)}>
      {children}
    </div>
  );
}

function useLocalState<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  useEffect(() => { try { const raw = localStorage.getItem(key); if (raw) setV(JSON.parse(raw)); } catch {} }, [key]);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, setV] as const;
}

export type Task = { id: string; title: string; done: boolean; eta: 15|30|60; createdAt: number };

export function WorkTasks({ onStartTimer }: { onStartTimer: (m: number)=>void }) {
  const [tasks, setTasks] = useLocalState<Task[]>("xinspire.tasks", []);
  const [input, setInput] = useState("");
  const add = (eta: 15|30|60) => {
    const t = input.trim(); if (!t) return;
    const id = (crypto?.randomUUID?.() ?? `t_${Date.now()}_${Math.random()}`);
    setTasks(ts => [{ id, title: t, done: false, eta, createdAt: Date.now() }, ...ts]);
    setInput(""); onStartTimer(eta);
  };
  const toggle = (id: string) => setTasks(ts => ts.map(t => t.id===id ? {...t, done: !t.done} : t));
  const remove = (id: string) => setTasks(ts => ts.filter(t => t.id!==id));

  return (
    <Glass className="p-4">
      <div className="font-semibold mb-2">Tâches rapides</div>
      <div className="flex gap-2">
        <Textarea rows={1} value={input} onChange={e=>setInput(e.target.value)}
          placeholder="Ajouter une tâche…" className="bg-white/10 border-white/20 text-white placeholder:text-white/50 flex-1 resize-none" />
        <Button onClick={()=>add(25)} variant="secondary">Ajouter</Button>
      </div>
      <div className="mt-3 flex gap-2">
        {[15,30,60].map(m=>(
          <button key={m} onClick={()=>add(m as 15|30|60)}
            className="px-3 py-1 rounded-full text-sm border bg-white/10 hover:bg-white/15 border-white/25">
            + {m} min
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-2 max-h-60 overflow-auto pr-1 no-scrollbar">
        {tasks.length===0 && <div className="text-white/60 text-sm">Aucune tâche.</div>}
        {tasks.map(t=>(
          <div key={t.id} className="rounded-xl border border-white/15 bg-white/5 p-2 flex items-center justify-between">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)} />
              <span className={t.done ? "line-through opacity-60" : ""}>{t.title}</span>
            </label>
            <div className="flex items-center gap-2">
              <button onClick={()=>onStartTimer(t.eta)} className="text-xs underline opacity-80 hover:opacity-100">
                Démarrer {t.eta} min
              </button>
              <button onClick={()=>remove(t.id)} className="text-xs opacity-70 hover:opacity-100">Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </Glass>
  );
}

export function WorkBrief() {
  const [title, setTitle] = useLocalState("xinspire.brief.title", "");
  const [why, setWhy] = useLocalState("xinspire.brief.why", "");
  const [how, setHow] = useLocalState("xinspire.brief.how", "");
  const [first, setFirst] = useLocalState("xinspire.brief.first", "");

  const fromInspiration = () => {
    const notes = localStorage.getItem("xinspire.notes") || "";
    if (!title) setTitle("Éclat intérieur");
    if (!why) setWhy("Ancrer une émotion simple et vraie.");
    if (!how) setHow("Une forme, une lumière, un silence.");
    if (!first) setFirst("Esquisse 3 variations en 120 secondes.");
    // ici tu peux appeler ton API LLM si tu veux un vrai brief depuis Oria + notes
  };
  const exportMd = () => {
    const md = `# Mini-brief\n**Titre**: ${title}\n**Pourquoi**: ${why}\n**Comment**: ${how}\n**Premier pas**: ${first}\n`;
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "brief.md"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Glass className="p-4">
      <div className="font-semibold mb-2">Mini-brief</div>
      <div className="grid gap-2">
        <Textarea rows={1} value={title} onChange={e=>setTitle(e.target.value)} placeholder="Titre…" className="bg-white/10 border-white/20" />
        <Textarea rows={2} value={why} onChange={e=>setWhy(e.target.value)} placeholder="Pourquoi…" className="bg-white/10 border-white/20" />
        <Textarea rows={3} value={how} onChange={e=>setHow(e.target.value)} placeholder="Comment…" className="bg-white/10 border-white/20" />
        <Textarea rows={2} value={first} onChange={e=>setFirst(e.target.value)} placeholder="Premier pas…" className="bg-white/10 border-white/20" />
      </div>
      <div className="mt-3 flex gap-2">
        <Button variant="secondary" onClick={fromInspiration}>Générer depuis l’inspiration</Button>
        <Button onClick={exportMd}>Exporter .md</Button>
      </div>
    </Glass>
  );
}
