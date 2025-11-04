
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import SuccessClient from "./client";
import { Suspense } from "react";
import { CheckoutSteps } from "@/components/checkout-steps";


export const metadata = {
  title: "Commande Confirmée - (X)yzz.ai",
  description: "Merci pour votre commande. Votre aventure créative commence maintenant.",
};

// This page will likely receive order details via search params in a real app
// e.g. /order/success?session_id=...
const OrderSuccessPage = () => {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 pt-28">
          <div className="max-w-4xl mx-auto">
              <CheckoutSteps currentStep="confirmation" />
          </div>
        </div>
        <Suspense>
          <SuccessClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
};

export default OrderSuccessPage;
