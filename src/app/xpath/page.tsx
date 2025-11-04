
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import XPathClient from "./client";
import { Zap, Search, BrainCircuit } from "lucide-react";
import { Suspense } from "react";

export const metadata = {
    title: "(X)path - Le Cerveau de Votre Cloud",
    description: "Explorez les connexions entre vos projets, vos idées et vos fichiers avec une recherche universelle et une visualisation de graphe de connaissances."
}

export default function XPathPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <Zap className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              (X)path
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Le cerveau de votre écosystème. Trouvez, reliez et comprenez toutes vos données créatives.
            </p>
          </div>
          
          <Suspense>
            <XPathClient />
          </Suspense>
        </section>
      </main>
      <Footer />
    </>
  );
}
