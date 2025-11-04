
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import CartClient from "./client";
import { Suspense } from 'react';
import { CheckoutSteps } from "@/components/checkout-steps";

export const metadata = {
    title: 'Votre Panier - (X)yzz.ai',
    description: "Consultez les articles de votre panier avant de passer à la caisse.",
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="max-w-4xl mx-auto mb-12">
            <CheckoutSteps currentStep="cart" />
          </div>
          <Suspense fallback={<div className="text-center">Chargement du panier...</div>}>
            <CartClient />
          </Suspense>
        </section>
      </main>
      <Footer />
    </>
  );
}
