
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import AvantegesClient from "./client";

export const metadata = {
  title: 'Avantages - (X)yzz.ai',
  description: "Découvrez pourquoi l'écosystème (X)yzz.ai est la solution ultime pour les créatifs, alliant performance, fluidité et intelligence.",
};

const AvantagesPage = () => {
  return (
    <>
      <Header />
      <main>
        <AvantegesClient />
      </main>
      <Footer />
    </>
  );
};

export default AvantagesPage;
