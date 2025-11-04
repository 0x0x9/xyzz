
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, CodeXml, Terminal, Globe, Rocket } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import XForgeClient from "./client";
import { Suspense } from "react";

const features = [
  {
    icon: CodeXml,
    title: "Build Automatique",
    description: "Compilez les applications générées par (X).code ou (X)frame en applications web ou natives (Electron, React Native) en un seul clic."
  },
  {
    icon: Globe,
    title: "Hébergement Serverless",
    description: "Déployez vos projets sur une infrastructure mondiale, rapide et scalable, sans vous soucier des serveurs.",
  },
  {
    icon: Terminal,
    title: "Console de Déploiement",
    description: "Gérez vos déploiements, vos domaines personnalisés et vos secrets d'environnement depuis une interface unifiée.",
  }
];

export default function XForgePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <Rocket className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              (X)forge
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Votre plateforme de build et de déploiement 'no-DevOps'. De l'idée au live, sans effort.
            </p>
             <div className="pt-4">
                <Button size="lg" asChild>
                    <Link href="/xos?open=forge">Ouvrir dans (X)OS <ArrowRight className="ml-2 h-4 w-4"/></Link>
                </Button>
            </div>
          </div>
          
          <Suspense fallback={<div className="w-full h-96 glass-card animate-pulse" />}>
            <XForgeClient />
          </Suspense>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-24">
            {features.map((feature, i) => (
                <Card key={i} className="glass-card border-transparent">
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
        </section>
      </main>
      <Footer />
    </>
  );
}
