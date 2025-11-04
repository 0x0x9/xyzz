
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Sparkles, Building, HelpCircle, Workflow, BarChart, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";


const plans = [
    {
        name: "Pro",
        price: "29€",
        priceDetails: "/mois",
        description: "La suite complète pour les créatifs indépendants et les passionnés.",
        features: [
            "200,000 Crédits (X) / mois",
            "20 Go de stockage (X)cloud",
            "Accès illimité à tous les outils",
            "Collaboration en temps réel",
            "Support technique prioritaire",
        ],
        buttonText: "Démarrer avec Pro",
        buttonVariant: "default",
        href: "/signup?plan=pro",
        isFeatured: true,
    },
    {
        name: "Entreprise",
        price: "Sur devis",
        priceDetails: "par utilisateur/mois",
        description: "Pour les équipes et studios cherchant à intégrer l'IA au cœur de leurs opérations pour des gains de productivité mesurables.",
        features: [
            "Tout ce qui est dans le plan Pro, plus :",
            "Tableaux de bord KPI (productivité, coûts, temps gagné)",
            "Intégrations natives (ERP, CRM, Slack, Teams)",
            "Automatisation des workflows et des tâches administratives",
            "Gestion avancée des utilisateurs et des permissions (SSO)",
            "Sécurité et conformité renforcées (logs d'audit, SLA)",
            "Support et onboarding dédiés"
        ],
        buttonText: "Contacter les ventes",
        buttonVariant: "outline",
        href: "/contact",
        isFeatured: false,
    },
    {
        name: "Découverte",
        price: "0€",
        priceDetails: "/toujours",
        description: "Idéal pour explorer l'écosystème et les outils de base.",
        features: [
            "10,000 Crédits (X) de bienvenue",
            "5 Go de stockage (X)cloud",
            "Accès limité aux outils de base",
            "Support communautaire",
        ],
        buttonText: "Commencer gratuitement",
        buttonVariant: "outline",
        href: "/signup",
        isFeatured: false,
    }
];

const faqItems = [
    {
        question: "Que sont les 'Crédits (X)' et comment sont-ils décomptés ?",
        answer: "Les Crédits (X) sont l'unité que nous utilisons pour mesurer l'utilisation des services d'IA. Chaque action, comme générer une image ou un plan de projet, consomme un certain nombre de crédits. 1 Crédit équivaut environ à 1000 tokens. Votre solde est visible dans votre espace client."
    },
    {
        question: "Que se passe-t-il si j'épuise mes crédits ou mon stockage ?",
        answer: "Vous pouvez acheter des recharges à tout moment. Nous proposons un pack de 500,000 Crédits (X) pour 10€, et un pack de 100 Go de stockage supplémentaire pour 8€/mois. Votre abonnement continue normalement."
    },
    {
        question: "Puis-je changer de plan plus tard ?",
        answer: "Absolument. Vous pouvez passer du plan Découverte au plan Pro, ou contacter notre équipe pour passer au plan Entreprise à tout moment depuis les paramètres de votre compte."
    },
    {
        question: "Quels moyens de paiement acceptez-vous ?",
        answer: "Nous acceptons toutes les principales cartes de crédit (Visa, MasterCard, American Express) ainsi que les paiements via PayPal pour les abonnements annuels."
    },
    {
        question: "Puis-je annuler mon abonnement à tout moment ?",
        answer: "Oui, vous pouvez annuler votre abonnement Pro à tout moment. Vous conserverez l'accès à toutes les fonctionnalités Pro jusqu'à la fin de votre période de facturation en cours."
    }
]

const SubscribePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center py-24 md:py-36">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
              Une offre pour chaque ambition.
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground">
              Choisissez le plan qui correspond à votre workflow. Évoluez à votre rythme.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
             {plans.map((plan) => (
                <Card key={plan.name} className={cn(
                    "glass-card flex flex-col transition-all duration-300",
                    plan.isFeatured ? "border-primary/50 ring-2 ring-primary/30" : "hover:border-primary/30 hover:-translate-y-2",
                     // Adjust order for mobile
                    plan.name === 'Découverte' ? 'order-3 lg:order-1' :
                    plan.name === 'Pro' ? 'order-1 lg:order-2' :
                    'order-2 lg:order-3'
                )}>
                    <CardHeader className="text-center p-8">
                         <div className={cn("inline-block p-3 rounded-2xl border w-fit mx-auto mb-4", plan.isFeatured ? "bg-primary/10 border-primary/20" : "bg-muted/50 border-border")}>
                            {plan.name === 'Découverte' && <Sparkles className="h-8 w-8 text-muted-foreground" />}
                            {plan.name === 'Pro' && <Sparkles className="h-8 w-8 text-primary animate-pulse" />}
                            {plan.name === 'Entreprise' && <Building className="h-8 w-8 text-muted-foreground" />}
                        </div>
                        <CardTitle className="text-3xl font-bold">{plan.name}</CardTitle>
                        <CardDescription className="text-muted-foreground pt-1 min-h-[40px]">
                            {plan.description}
                        </CardDescription>
                        <div className="pt-4">
                            <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                            {plan.priceDetails && <span className="text-base font-normal text-muted-foreground">{plan.priceDetails}</span>}
                        </div>
                    </CardHeader>
                    <CardContent className="px-8 flex-grow">
                         <ul className="space-y-4 text-foreground/90">
                            {plan.features.map((feature, i) => (
                               <li key={i} className="flex items-start gap-3 text-left">
                                <Check className={cn("h-5 w-5 shrink-0 mt-0.5", plan.isFeatured ? "text-primary" : "text-muted-foreground")} />
                                <span>{feature}</span>
                               </li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter className="p-8 mt-auto">
                        <Button variant={plan.buttonVariant as any} className="w-full text-lg h-12 rounded-full" asChild>
                           <Link href={plan.href}>{plan.buttonText}</Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-24">
             <div className="text-center mb-12">
                <div className="inline-block bg-primary/10 p-3 rounded-2xl border border-primary/20 w-fit mx-auto mb-4">
                    <HelpCircle className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold">Questions Fréquentes</h2>
             </div>
             <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="glass-card px-6 rounded-2xl mb-3">
                        <AccordionTrigger className="text-lg text-left hover:no-underline">{item.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-base">
                            {item.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
export default SubscribePage;
