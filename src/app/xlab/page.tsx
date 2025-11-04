import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Beaker, Code, GitBranch } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import XLabClient from "./client";

const features = [
  {
    icon: Beaker,
    title: "Sandbox d'IA",
    description: "Testez des prototypes d'IA et des extensions développées par la communauté dans un environnement sécurisé."
  },
  {
    icon: Code,
    title: "Developer Studio",
    description: "Accédez à un environnement de développement intégré pour créer, tester et publier vos propres flux Genkit et outils IA.",
  },
  {
    icon: GitBranch,
    title: "Accès Anticipé",
    description: "Soyez le premier à essayer les fonctionnalités internes et les projets de R&D de l'équipe (X)yzz.ai.",
  }
];

export default function XLabPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <Beaker className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              (X)lab
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Le laboratoire d'expérimentation. Testez, créez et repoussez les limites de l'IA créative.
            </p>
             <div className="pt-4">
                <Button size="lg" asChild>
                    <Link href="/xos?open=xlab">Ouvrir dans (X)OS <ArrowRight className="ml-2 h-4 w-4"/></Link>
                </Button>
            </div>
          </div>
          
          <XLabClient />

        </section>
      </main>
      <Footer />
    </>
  );
}
