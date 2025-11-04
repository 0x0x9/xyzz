
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import CheckoutClient from "./client";
import { Suspense } from 'react';
import { CheckoutSteps } from "@/components/checkout-steps";

function CheckoutPageSkeleton() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
            <div className="lg:col-span-7 space-y-8">
                <div className="h-10 w-full" />
                <div className="h-64 w-full" />
                <div className="h-80 w-full" />
            </div>
             <div className="lg:col-span-5">
                 <div className="h-96 w-full" />
             </div>
        </div>
    )
}

const CheckoutPage = () => {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 md:px-6 py-28 md:py-36">
           <div className="max-w-4xl mx-auto mb-12">
            <CheckoutSteps currentStep="payment" />
          </div>
          <Suspense fallback={<CheckoutPageSkeleton/>}>
            <CheckoutClient />
          </Suspense>
        </section>
      </main>
      <Footer />
    </>
  );
}
export default CheckoutPage;
