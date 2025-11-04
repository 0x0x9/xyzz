
import AccountingClient from "./client";
import { Suspense } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = {
  title: "(X)count - Votre assistant comptable",
  description:
    "Gérez vos finances en toute simplicité. Suivez vos revenus, dépenses et factures avec un tableau de bord intelligent.",
};

const AccountingPage = () => {
  return (
    <div className="w-full space-y-16">
      <section className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 p-3 rounded-full w-fit animate-gradient-x">
            <Calculator className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 animate-gradient-x">
          (X)count
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          Votre comptabilité, simplifiée. Suivez vos revenus, gérez vos
          dépenses et prenez des décisions éclairées.
        </p>
        <div className="mt-8">
          <Button size="lg" className="rounded-full" asChild>
            <Link href="/xos?open=accounting">
              Ouvrir dans (X)OS
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
      <Suspense>
        <AccountingClient />
      </Suspense>
    </div>
  );
};

export default AccountingPage;
