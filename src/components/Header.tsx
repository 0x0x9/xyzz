
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ShoppingCart,
  Trash2,
  Layers,
  BrainCircuit,
  Lightbulb,
  Film,
  AudioLines,
  FileText,
  Wand2,
  SquareTerminal,
  LayoutTemplate,
  Music,
  CodeXml,
  ArrowRight,
  Cpu,
  Sparkles,
  BookOpen,
  Paintbrush,
  Users,
  Check,
  Plus,
  Minus,
  Download,
  MessageSquare,
  FilePenLine,
  FileKey,
  Briefcase,
  Phone,
  User as UserIcon,
  LogOut,
  Heart,
  Home,
  ShoppingBag,
  Info,
  Cloud,
  ChevronRight as ChevronRightIcon,
  GitBranch,
  Package,
  Search,
  Image as ImageIconLucide,
  Telescope,
  Beaker,
  BarChart,
  Shield,
  Rocket,
  GraduationCap,
  Calculator,
  Bone,
  Podcast,
  Scale
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { cn } from "@/lib/utils";
import HeaderLogo from "@/components/layout/header-logo";
import { useCart } from "@/hooks/use-cart-store";
import Image from "next/image";
import { ScrollArea } from "./ui/scroll-area";
import { ThemeToggle } from "./theme-toggle";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { motion, AnimatePresence } from "framer-motion";

import { Separator } from "./ui/separator";
import { useAuth } from './auth-component';
import { useIsClient, useIsMobile } from '@/hooks/use-is-client';
import imageData from '@/lib/placeholder-images.json';
import { useToast } from "@/hooks/use-toast";
import { getDefaultConfig } from "./ui/pc-configurator";
import { usePageTransition } from "@/hooks/use-page-transition";
import { Navigator } from './navigator';
import { useKey } from "@/hooks/use-key";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { MobileSheetNav } from "./layout/mobile-sheet-nav";


const ecosystemLinks = [
    { href: "/features", label: "Fonctionnalités", icon: Layers, description: "L'écosystème unifié." },
    { href: "/hardware", label: "Matériel", icon: Cpu, description: "Nos workstations." },
    { href: "/download", label: "Téléchargement", icon: Download, description: "Installer (X)OS." },
    { href: "/oria", label: "Oria", icon: Sparkles, description: "Votre assistant IA." },
    { href: "/status", label: "Statut des produits", icon: Package, description: "Beta et précommandes." },
    { href: "/store", label: "Boutique", icon: ShoppingBag, description: "Acheter nos produits." },
];

const cloudServicesLinks = [
    { href: "/xsync", label: "(X)sync", icon: Cloud, description: "Synchronisation & Device Mesh" },
    { href: "/xtrain", label: "(X)train", icon: BrainCircuit, description: "Hub de fine-tuning IA" },
    { href: "/xforge", label: "(X)forge", icon: Rocket, description: "Build & Deploy 'no-DevOps'" },
    { href: "/xconnect", label: "(X)connect", icon: Users, description: "Hub social & co-création IA" },
    { href: "/xinsight", label: "(X)insight", icon: BarChart, description: "Analytics créatif" },
    { href: "/xvault", label: "(X)vault", icon: Shield, description: "Sécurité & Identité numérique." },
    { href: "/xlab", label: "(X)lab", icon: Beaker, description: "Espace d'expérimentation IA." },
];


const communityLinks = [
    { href: "/gallery", label: "Galerie (X)hibit", icon: Paintbrush, description: "Les créations de la communauté." },
    { href: "/collaborations", label: "Collaborations", icon: Heart, description: "Trouvez des partenaires." },
    { href: "/opensource", label: "Open Source", icon: GitBranch, description: "Contribuez à nos projets." },
    { href: "/blog", label: "Blog", icon: BookOpen, description: "Tutoriels et analyses." },
    { href: "/edu", label: "(X)edu", icon: GraduationCap, description: "Apprentissage guidé." },
];

const companyLinks = [
    { href: "/about", label: "À Propos", icon: Users, description: "Notre mission et notre équipe." },
    { href: "/vision", label: "Roadmap", icon: Telescope, description: "Notre vision pour le futur." },
    { href: "/careers", label: "Carrières", icon: Briefcase, description: "Rejoignez la révolution." },
    { href: "/contact", label: "Contact", icon: Phone, description: "Discutons de votre projet." },
]

type IconComp = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const creationTools: Array<{
  href: string;
  label: string;
  icon: IconComp;
  description: string;
}> = [
  { href: "/flux",            label: "Lancer un Projet IA", icon: Wand2,      description: "Orchestrer un projet complet de A à Z." },
  { href: "/maestro",         label: "Planifier une Tâche", icon: BrainCircuit,description: "Générer un plan d'action détaillé." },
  { href: "/xos?open=motion", label: "Créer une Vidéo",     icon: Film,       description: "Écrire un script et générer les scènes." },
  { href: "/xos?open=image",  label: "Générer une Image",    icon: ImageIconLucide,  description: "Donner vie à une idée visuelle." },
  { href: "/xos?open=text",   label: "Rédiger un Texte",     icon: FileText,   description: "Écrire un article, un script, un poème." },
  { href: "/xos?open=accounting",   label: "Gérer la comptabilité",     icon: Calculator,   description: "Suivre revenus et dépenses." },
];

function CartSheet() {
  const { items, removeItem, total, itemCount, addItem, decreaseItem } =
    useCart();
  const isClient = useIsClient();

  if (!isClient) {
    return (
        <Button
            variant="glass"
            size="icon"
            className="w-9 h-9 md:w-10 md:h-10"
            disabled
        >
          <ShoppingCart className="h-5 w-5" />
        </Button>
    )
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="glass"
          size="icon"
          className="relative text-foreground/80 hover:text-foreground h-9 w-9 md:h-10 md:h-10"
        >
          <ShoppingCart className="h-5 w-5" />
          {itemCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              {itemCount > 9 ? '9+' : itemCount}
            </span>
          )}
          <span className="sr-only">Ouvrir le panier</span>
        </Button>
      </SheetTrigger>
      <SheetContent overlayClassName="bg-black/20" className="w-full sm:max-w-md glass-card flex flex-col p-0 border-l border-white/10">
        <header className="p-6 border-b border-border">
          <h2 className="text-2xl font-semibold">Votre Panier</h2>
        </header>
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground/30 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">
              Votre panier est vide.
            </p>
          </div>
        ) : (
          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border border-border">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {item.price.toFixed(2)}€
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-7 w-7"
                        onClick={() => decreaseItem(item.cartItemId)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="font-bold text-sm w-4 text-center">
                        {item.quantity}
                      </span>
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-7 w-7"
                        onClick={() => addItem(item)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(item.cartItemId)}
                    className="shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
        <footer className="p-6 mt-auto border-t border-border space-y-4">
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{total.toFixed(2)}€</span>
          </div>
          <SheetClose asChild>
            <Button
              size="lg"
              className="w-full"
              asChild
              disabled={items.length === 0}
            >
              <Link href="/checkout">Passer au paiement</Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button
              size="lg"
              variant="outline"
              className="w-full"
              asChild
            >
              <Link href="/account/orders">Voir mes commandes</Link>
            </Button>
          </SheetClose>
        </footer>
      </SheetContent>
    </Sheet>
  );
}

const NavMenuItem = ({ href, children, icon: Icon, onSelect }: { href: string, children: React.ReactNode, icon: React.ElementType, onSelect: () => void }) => (
    <li>
      <NavigationMenu.Link asChild>
        <Link href={href} onClick={onSelect} className="group block select-none rounded-lg p-3 leading-none no-underline outline-none transition-all duration-200 hover:bg-foreground/5 focus:bg-foreground/10">
           <div className="flex items-center gap-4">
              <div className="p-2 bg-foreground/5 rounded-lg border border-transparent group-hover:border-foreground/10 transition-colors">
                  <Icon className="h-5 w-5 text-accent transition-colors group-hover:text-primary" />
              </div>
              <div>
                 <div className="text-base font-medium leading-none text-foreground">{children}</div>
              </div>
           </div>
        </Link>
      </NavigationMenu.Link>
    </li>
);

const MainNav = () => {
    const [activeMenu, setActiveMenu] = useState('');

    const handleSelect = () => {
        setActiveMenu('');
    };

    return (
        <motion.nav
            key="main-nav"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="hidden lg:flex items-center gap-1 bg-background/30 border border-border rounded-full p-1"
        >
             <NavigationMenu.Root value={activeMenu} onValueChange={setActiveMenu} className="relative z-[60]">
                <NavigationMenu.List className="flex items-center">
                    <NavigationMenu.Item value="discover">
                        <NavigationMenu.Trigger className="group text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full h-9 px-4 text-sm font-semibold transition-colors flex items-center gap-2">
                             Découvrir <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                        </NavigationMenu.Trigger>
                        <NavigationMenu.Content asChild>
                           <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                transition={{ duration: 0.18, ease: "easeOut" }}
                                className="absolute top-full left-0 mt-3 w-[600px] glass-card p-4 grid grid-cols-2 gap-x-4"
                            >
                                <div className="space-y-1">
                                    <h3 className="px-3 py-2 text-sm font-semibold text-muted-foreground">Écosystème</h3>
                                    <ul className="flex flex-col gap-1">
                                        {ecosystemLinks.map(link => <NavMenuItem key={link.href} href={link.href} icon={link.icon} onSelect={handleSelect}>{link.label}</NavMenuItem>)}
                                    </ul>
                                </div>
                                <div className="space-y-1">
                                    <h3 className="px-3 py-2 text-sm font-semibold text-muted-foreground">Cloud Services</h3>
                                    <ul className="flex flex-col gap-1">
                                        {cloudServicesLinks.slice(0, 4).map(link => <NavMenuItem key={link.href} href={link.href} icon={link.icon} onSelect={handleSelect}>{link.label}</NavMenuItem>)}
                                    </ul>
                                </div>
                            </motion.div>
                        </NavigationMenu.Content>
                    </NavigationMenu.Item>
                    
                    <NavigationMenu.Item>
                        <Link href="/store" legacyBehavior passHref><NavigationMenu.Link className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full h-9 px-4 text-sm font-semibold transition-colors flex items-center">Boutique</NavigationMenu.Link></Link>
                    </NavigationMenu.Item>
                     <NavigationMenu.Item>
                        <Link href="/tools" legacyBehavior passHref><NavigationMenu.Link className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full h-9 px-4 text-sm font-semibold transition-colors flex items-center">Outils</NavigationMenu.Link></Link>
                    </NavigationMenu.Item>
                     <NavigationMenu.Item>
                        <Link href="/community" legacyBehavior passHref><NavigationMenu.Link className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full h-9 px-4 text-sm font-semibold transition-colors flex items-center">Communauté</NavigationMenu.Link></Link>
                    </NavigationMenu.Item>
                    <NavigationMenu.Item value="create">
                        <NavigationMenu.Trigger className="text-foreground/80 hover:text-foreground bg-transparent hover:bg-foreground/10 rounded-full h-9 w-9 text-sm font-semibold transition-colors flex items-center justify-center">
                          <Plus />
                        </NavigationMenu.Trigger>
                        <NavigationMenu.Content
                          className="absolute left-1/2 top-full mt-2 -translate-x-1/2 z-[70] w-[600px] focus:outline-none"
                        >
                          <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="grid grid-cols-2 gap-4 p-4 glass-card rounded-2xl border border-border/50 shadow-lg"
                          >
                            <div className="col-span-1 flex flex-col gap-2">
                              <h3 className="font-semibold px-3 text-sm">Création Rapide</h3>
                              {creationTools.map((tool) => (
                                <NavigationMenu.Link asChild key={tool.href}>
                                  <Link href={tool.href}>
                                    <div className="group flex items-start gap-3 p-3 rounded-lg hover:bg-accent/10">
                                      <tool.icon className="h-5 w-5 mt-0.5 text-muted-foreground group-hover:text-primary transition-colors" />
                                      <div>
                                        <span className="font-medium text-sm">{tool.label}</span>
                                        <p className="text-xs text-muted-foreground">{tool.description}</p>
                                      </div>
                                    </div>
                                  </Link>
                                </NavigationMenu.Link>
                              ))}
                            </div>
                            <div className="col-span-1 bg-accent/5 rounded-xl p-6 flex flex-col justify-center text-center items-center">
                              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center border border-accent/20 mb-4">
                                <Sparkles className="h-8 w-8 text-accent" />
                              </div>
                              <h4 className="font-bold text-lg">Explorez tous les outils</h4>
                              <p className="text-sm text-muted-foreground mt-2 mb-4">
                                Plongez dans la suite complète des outils créatifs IA de (X)yzz.
                              </p>
                              <Button asChild>
                                <Link href="/tools">Voir toute la suite <ArrowRight className="ml-2 h-4 w-4" /></Link>
                              </Button>
                            </div>
                          </motion.div>
                        </NavigationMenu.Content>
                    </NavigationMenu.Item>
                </NavigationMenu.List>
             </NavigationMenu.Root>
        </motion.nav>
    );
};

export function Header() {
  const { user, handleSignOut } = useAuth();
  const isClient = useIsClient();
  const [isNavigatorOpen, setNavigatorOpen] = useState(false);
  const isMobile = useIsMobile();

  useKey('k', () => setNavigatorOpen(true));
  
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 p-4">
        <div className="relative container mx-auto px-4 md:px-6 h-16 grid grid-cols-3 items-center rounded-full glass-card">
          <div className="header-halo-container">
            <div className="header-halo one" />
            <div className="header-halo two" />
            <div className="header-halo three" />
          </div>
          <div className="flex items-center gap-2 justify-self-start">
            <Link
              href="/"
              className="flex items-center gap-3 font-bold text-xl text-foreground"
            >
              <HeaderLogo />
              <span className="hidden sm:inline">(X)yzz.</span>
            </Link>
          </div>

          <div className="justify-self-center">
              <AnimatePresence mode="wait">
                  <MainNav />
              </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 justify-self-end">
            {isClient && !isMobile && (
              <div className="flex items-center gap-2">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="glass" size="icon" className="h-9 w-9 md:h-10 md:h-10" onClick={() => setNavigatorOpen(true)}>
                        <Search className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent className="glass-card">
                        <p>Rechercher (⌘K)</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <ThemeToggle />
                <CartSheet />
                {user ? (
                    <NavigationMenu.Root>
                      <NavigationMenu.List>
                        <NavigationMenu.Item>
                          <NavigationMenu.Trigger asChild>
                            <Button variant="glass" className="flex items-center gap-2 h-9 px-2 md:h-10 md:px-3">
                                <Image src={user.photoURL || imageData.general.user_avatar.src} alt={user.displayName || "Avatar"} width={28} height={28} className="rounded-full w-6 h-6 md:w-7 md:h-7" data-ai-hint="person portrait" sizes="28px" />
                                <span className="hidden md:inline">{user.displayName}</span>
                                <ChevronDown className="h-4 w-4" />
                            </Button>
                          </NavigationMenu.Trigger>
                          <NavigationMenu.Content className="absolute top-full right-0 mt-4">
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="w-56 glass-card p-2"
                            >
                                <NavigationMenu.Link asChild><Link href="/account"><div className="p-2 flex items-center gap-2 rounded-lg hover:bg-accent/10"><UserIcon className="mr-2 h-4 w-4"/>Mon Compte</div></Link></NavigationMenu.Link>
                                <NavigationMenu.Link asChild><Link href="/cloud"><div className="p-2 flex items-center gap-2 rounded-lg hover:bg-accent/10"><Cloud className="mr-2 h-4 w-4"/>(X)cloud</div></Link></NavigationMenu.Link>
                                <NavigationMenu.Link asChild><Link href="/chat"><div className="p-2 flex items-center gap-2 rounded-lg hover:bg-accent/10"><Heart className="mr-2 h-4 w-4"/>Pulse</div></Link></NavigationMenu.Link>
                                <Separator className="my-2" />
                                <button onClick={handleSignOut} className="w-full text-left p-2 flex items-center gap-2 rounded-lg hover:bg-destructive/20 text-destructive transition-colors text-sm font-medium">
                                    <LogOut className="mr-2 h-4 w-4"/>
                                    Déconnexion
                                </button>
                            </motion.div>
                          </NavigationMenu.Content>
                        </NavigationMenu.Item>
                      </NavigationMenu.List>
                    </NavigationMenu.Root>
                ) : (
                    <Button className="rounded-full" asChild>
                        <Link href="/login">Accéder à mon espace</Link>
                    </Button>
                )}
              </div>
            )}
            {isClient && isMobile && (
                 <div className="flex items-center gap-2">
                    <CartSheet />
                    <MobileSheetNav />
                 </div>
            )}
          </div>
        </div>
      </header>
      <Navigator open={isNavigatorOpen} onOpenChange={setNavigatorOpen} />
    </>
  );
}
