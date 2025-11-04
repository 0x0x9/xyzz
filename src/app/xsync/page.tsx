
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Wifi, Smartphone, Laptop, Cloud, Share2, Workflow } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import XSyncClient from "../xsync/client";
import { Suspense } from "react";

const features = [
  {
    icon: Wifi,
    title: "Synchronisation Instantanée",
    description: "Vos fichiers sont toujours à jour, sur tous vos appareils. Commencez sur votre station de travail, continuez sur votre laptop, sans y penser."
  },
  {
    icon: Smartphone,
    title: "Device Mesh",
    description: "Partagez les ressources entre vos appareils. Utilisez la puissance de calcul de votre station depuis votre tablette (fonctionnalité avancée).",
    isAdvanced: true,
  },
  {
    icon: Share2,
    title: "Collaboration Transparente",
    description: "Invitez des collaborateurs dans vos projets. Travaillez sur les mêmes fichiers en temps réel, comme si vous étiez dans la même pièce.",
  },
  {
    icon: Workflow,
    title: "API Universelle",
    description: "Connectez vos outils préférés comme Notion, Figma ou Unreal Engine à (X)cloud pour un workflow véritablement unifié.",
  }
];

export default function XSyncPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <Cloud className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              (X)sync
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Le système nerveux de votre créativité. L'unification de vos appareils, projets et collaborateurs.
            </p>
            <div className="pt-4">
                <Button size="lg" asChild>
                    <Link href="/cloud?tab=sync">Accéder à (X)cloud <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
            {features.map((feature, i) => (
                <Card key={i} className="glass-card">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                                <feature.icon className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle>{feature.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                </Card>
            ))}
          </div>
          
          <Suspense>
            <XSyncClient />
          </Suspense>

        </section>
      </main>
      <Footer />
    </>
  );
}
