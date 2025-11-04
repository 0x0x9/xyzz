
import FeaturesClient from "./client";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: 'Fonctionnalités - (X)OS',
  description: "Découvrez en détail l'écosystème (X)yzz : (X)OS, nos workstations, et pourquoi notre approche unifiée est supérieure.",
};

const FeaturesPage = () => {
  return (
    <>
      <Header />
      <FeaturesClient />
      <Footer />
    </>
  );
}

export default FeaturesPage;
