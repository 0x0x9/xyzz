
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart, Lightbulb, Workflow } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import XInsightClient from "./client";
import { Suspense } from "react";

const features = [
  {
    icon: BarChart,
    title: "Tableaux de Bord Créatifs",
    description: "Suivez le temps passé sur vos projets, les outils les plus utilisés et visualisez votre productivité de manière intelligente."
  },
  {
    icon: Lightbulb,
    title: "Suggestions IA Personnalisées",
    description: "Recevez des recommandations de l'IA pour optimiser vos workflows, découvrir de nouveaux outils ou améliorer votre style créatif.",
  },
  {
    icon: Workflow,
    title: "Visualisation des Connexions",
    description: "Explorez un graphe interactif qui montre comment vos idées, projets et créations sont liés les uns aux autres.",
  }
];

export default function XInsightPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <BarChart className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              (X)insight
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Votre tableau de bord analytique. Mesurez, analysez et optimisez votre créativité.
            </p>
             <div className="pt-4">
                <Button size="lg" asChild>
                    <Link href="/xos?open=xinsight">Ouvrir dans (X)OS <ArrowRight className="ml-2 h-4 w-4"/></Link>
                </Button>
            </div>
          </div>
          
          <Suspense>
            <XInsightClient />
          </Suspense>

        </section>
      </main>
      <Footer />
    </>
  );
}
