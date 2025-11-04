
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import OpenSourceClient from "./client";

export const metadata = {
  title: 'Open Source - (X)yzz.ai',
  description: "Rejoignez notre communauté de développeurs et contribuez à bâtir le futur de la création open source.",
};

const OpenSourcePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <OpenSourceClient />
      </main>
      <Footer />
    </div>
  );
}

export default OpenSourcePage;
