
'use client';

import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { cn } from '@/lib/utils';
import { useLocalState } from '@/hooks/use-local-state';

function Glass({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('rounded-2xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_18px_70px_rgba(0,0,0,0.35)]', className)}>
      {children}
    </div>
  );
}

export function MonetizePanel() {
  const [brief] = useLocalState("xinspire.brief", { title:"", why:"", how:"", first:"" });
  const [pitch, setPitch] = useState<string>("");
  const [status, setStatus] = useState<"idle"|"gen"|"done">("idle");

  const genPitch = async () => {
    try {
      setStatus("gen");
      // Mock : remplacez plus tard par votre /api/generatePitch
      const p = `TITRE — ${brief.title || "Projet"}\n\nProblème: ${brief.why || "À préciser."}\nSolution: ${brief.how || "Approche créative et différenciante."}\nPremière étape: ${brief.first || "Prototype en 48h."}\nCTA: Rejoignez l’aventure.`;
      await new Promise(r=>setTimeout(r, 800));
      setPitch(p);
      setStatus("done");
    } catch { setStatus("idle"); }
  };

  const exportLanding = () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${brief.title || "Mon Projet"}</title>
<style>
body{margin:0;background:#0b0b0c;color:#fff;font-family:system-ui,-apple-system,Segoe UI,Roboto}
.hero{height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;
background:radial-gradient(40% 40% at 50% 30%,rgba(96,165,250,.25),transparent 60%),#0b0b0c}
h1{font-size:48px;margin:0 0 8px}
p{opacity:.8;max-width:720px;text-align:center}
.cta{margin-top:24px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);padding:12px 16px;border-radius:999px;color:#fff;text-decoration:none}
</style></head>
<body><div class="hero"><h1>${brief.title || "Mon Projet"}</h1>
<p>${brief.why || "Pourquoi maintenant ?"} — ${brief.how || "Comment on s'y prend."}</p>
<a class="cta" href="#">Me tenir informé(e)</a></div></body></html>`;
    const blob = new Blob([html], {type:"text/html"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "landing.html"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Glass className="p-4">
        <div className="font-semibold mb-2">Pitch deck (auto)</div>
        <p className="text-sm text-white/70 mb-3">Génère un pitch de base à partir du brief. Tu pourras itérer ensuite.</p>
        <div className="flex gap-2">
          <Button onClick={genPitch} disabled={status==="gen"}>{status==="gen" ? "Génération…" : "Générer un pitch"}</Button>
          <Button variant="secondary" onClick={exportLanding}>Exporter Landing</Button>
        </div>
        <Textarea rows={10} value={pitch} onChange={e=>setPitch(e.target.value)} className="mt-3 bg-white/10 border-white/20" placeholder="Ton pitch apparaîtra ici..." />
      </Glass>

      <Glass className="p-4">
        <div className="font-semibold mb-2">Connecter pour vendre</div>
        <p className="text-sm text-white/70">Active tes connecteurs dans “API Connect” puis publie.</p>
        <div className="grid gap-2 mt-3">
          <button className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-left hover:bg-white/15">
            Publier sur Gumroad (bientôt)
          </button>
          <button className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-left hover:bg-white/15">
            Créer un produit Stripe (bientôt)
          </button>
          <button className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-left hover:bg-white/15">
            Shop Shopify (bientôt)
          </button>
        </div>
      </Glass>
    </div>
  );
}
