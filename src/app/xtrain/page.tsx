
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, BrainCircuit, UploadCloud, TrendingUp, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import XTrainClient from "./client";
import { Suspense } from "react";

const features = [
  {
    icon: UploadCloud,
    title: "Entraînement Personnalisé",
    description: "Importez vos propres datasets (textes, images, sons) pour fine-tuner nos modèles IA et créer une intelligence qui vous ressemble."
  },
  {
    icon: TrendingUp,
    title: "Suivi de Performance",
    description: "Visualisez les métriques de vos modèles entraînés, comparez les versions et choisissez celle qui convient le mieux à votre usage.",
  },
  {
    icon: ShoppingCart,
    title: "Marketplace de 'Brains'",
    description: "Partagez vos modèles avec la communauté ou découvrez des IA spécialisées entraînées par d'autres créatifs.",
  }
];

export default function XTrainPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <BrainCircuit className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              (X)train
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Le hub de fine-tuning IA. Sculptez votre propre intelligence artificielle.
            </p>
             <div className="pt-4">
                <Button size="lg" asChild>
                    <Link href="/xos?open=xtrain">Ouvrir dans (X)OS <ArrowRight className="ml-2 h-4 w-4"/></Link>
                </Button>
            </div>
          </div>
          
          <Suspense fallback={<div className="w-full h-96 glass-card animate-pulse" />}>
            <XTrainClient />
          </Suspense>

        </section>
      </main>
      <Footer />
    </>
  );
}
