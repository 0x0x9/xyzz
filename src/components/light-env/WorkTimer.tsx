
'use client';

import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { BookOpen, CheckSquare, X, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Task } from './WorkWidgets';

function useLocalState<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  useEffect(() => { try { const raw = localStorage.getItem(key); if (raw) setV(JSON.parse(raw)); } catch {} }, [key]);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, setV] as const;
}

export function FocusModalContent() {
    const [tasks] = useLocalState<Task[]>("xinspire.tasks", []);
    const [brief] = useLocalState<{ title: string; why: string; how: string; first: string }>("xinspire.brief", { title: '', why: '', how: '', first: '' });

    return (
        <DialogContent className="glass-card max-w-2xl text-white">
            <DialogHeader>
                <DialogTitle className="text-2xl">Session de Focus</DialogTitle>
                <DialogDescription>
                    Restez concentré sur vos objectifs.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
                <div>
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><BookOpen className="h-5 w-5 text-primary" /> Mini-Brief</h3>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                        <h4 className="font-bold">{brief.title || "Mon Brief"}</h4>
                        <p><strong>Pourquoi :</strong> {brief.why || "Aucun 'pourquoi' défini."}</p>
                        <p><strong>Comment :</strong> {brief.how || "Aucun 'comment' défini."}</p>
                        <p><strong>Premier pas :</strong> {brief.first || "Aucun 'premier pas' défini."}</p>
                    </div>
                </div>
                 <div>
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><CheckSquare className="h-5 w-5 text-primary" /> Tâches Rapides</h3>
                    <div className="space-y-2">
                        {tasks.length > 0 ? tasks.map(t => (
                            <div key={t.id} className="text-sm rounded-lg border border-white/10 bg-white/5 p-3 flex items-center gap-3">
                               <div className={cn("w-4 h-4 rounded-sm border-2 flex items-center justify-center", t.done ? 'bg-primary border-primary' : 'border-white/30')}>
                                 {t.done && <X className="w-3 h-3"/>}
                               </div>
                               <span className={cn(t.done && "line-through text-white/50")}>{t.title}</span>
                            </div>
                        )) : <p className="text-sm text-white/60">Aucune tâche pour cette session.</p>}
                    </div>
                </div>
            </div>
        </DialogContent>
    );
}

export function WorkTimer({ minutes, onEnd }: { minutes: number|null; onEnd: ()=>void }) {
    const [remain, setRemain] = useState(0);
    const [isFocusModalOpen, setIsFocusModalOpen] = useState(false);

    useEffect(()=> {
      if (minutes === null) {
          setRemain(0);
          return;
      }
      setRemain(minutes*60);
      const id = setInterval(()=> setRemain(s => {
          if (s > 1) return s - 1;
          onEnd();
          return 0;
      }), 1000);
      return ()=> clearInterval(id);
    }, [minutes, onEnd]);

    if (!minutes || remain <= 0) return null;

    const mm = String(Math.floor(remain/60)).padStart(2,'0');
    const ss = String(remain%60).padStart(2,'0');

    return (
      <Dialog open={isFocusModalOpen} onOpenChange={setIsFocusModalOpen}>
        <DialogTrigger asChild>
           <div
                role="button"
                className="fixed top-4 right-4 z-30"
            >
              <div
                className="px-4 py-2 cursor-pointer hover:bg-white/15 transition-colors rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-lg"
              >
                <div className="text-xs uppercase tracking-wider text-white/70 flex items-center gap-1.5">
                  <Timer className="w-3 h-3" /> Focus
                </div>
                <div className="text-xl font-semibold tracking-tighter">{mm}:{ss}</div>
              </div>
            </div>
        </DialogTrigger>
        <FocusModalContent />
      </Dialog>
    );
}
