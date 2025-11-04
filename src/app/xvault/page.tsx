import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import XVaultClient from "./client";
import { Suspense } from "react";

export default function XVaultPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
            <div className="inline-block bg-primary/10 p-4 rounded-2xl border border-primary/20 mb-4">
                <Shield className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              (X)vault
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Votre coffre-fort numérique. Protégez votre identité, vos droits et votre propriété intellectuelle.
            </p>
          </div>
          
          <Suspense>
            <XVaultClient />
          </Suspense>

        </section>
      </main>
      <Footer />
    </>
  );
}
