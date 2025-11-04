import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import VisionClient from "./client";

export const metadata = {
  title: 'Vision & Roadmap Produit - (X)yzz.ai',
  description: "Découvrez notre vision et notre roadmap pour le futur de l'écosystème créatif (X)yzz.ai, incluant Clone, (X)OS et Oria.",
};

export default function VisionPage() {
    return (
        <>
            <Header />
            <main>
                <VisionClient />
            </main>
            <Footer />
        </>
    );
}
