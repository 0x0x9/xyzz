
'use client';

import Link from "next/link";
import {
  Menu,
  X as XIcon,
  ChevronDown,
  ShoppingCart,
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
  Cloud,
  Package,
  GitBranch,
  GraduationCap,
  Beaker,
  Telescope,
  Rocket,
  BarChart,
  Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Separator } from "../ui/separator";
import { useAuth } from '../auth-component';
import { useIsClient } from '@/hooks/use-is-client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCart } from "@/hooks/use-cart-store";
import { ThemeToggle } from '../theme-toggle';
import HeaderLogo from './header-logo';
import { useState } from 'react';

const ecosystemLinks = [
    { href: "/features", label: "Fonctionnalités", icon: Layers },
    { href: "/hardware", label: "Matériel", icon: Cpu },
    { href: "/download", label: "Téléchargement", icon: Download },
    { href: "/oria", label: "Oria", icon: Sparkles },
    { href: "/status", label: "Statut des produits", icon: Package },
];

const cloudServicesLinks = [
    { href: "/xsync", label: "(X)sync", icon: Cloud },
    { href: "/xtrain", label: "(X)train", icon: BrainCircuit },
    { href: "/xforge", label: "(X)forge", icon: Rocket },
    { href: "/xconnect", label: "(X)connect", icon: Users },
    { href: "/xinsight", label: "(X)insight", icon: BarChart },
    { href: "/xvault", label: "(X)vault", icon: Shield },
    { href: "/xlab", label: "(X)lab", icon: Beaker },
];

const communityLinks = [
    { href: "/gallery", label: "Galerie (X)hibit", icon: Paintbrush },
    { href: "/collaborations", label: "Collaborations", icon: Heart },
    { href: "/opensource", label: "Open Source", icon: GitBranch },
    { href: "/blog", label: "Blog", icon: BookOpen },
    { href: "/edu", label: "(X)edu", icon: GraduationCap },
];

const companyLinks = [
    { href: "/about", label: "À Propos", icon: Users },
    { href: "/vision", label: "Roadmap", icon: Telescope },
    { href: "/careers", label: "Carrières", icon: Briefcase },
    { href: "/contact", label: "Contact", icon: Phone },
];

export function MobileSheetNav() {
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const { user } = useAuth();
    const isClient = useIsClient();

    return (
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Ouvrir le menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full glass-card flex flex-col p-0 border-l border-white/10">
            <div className="flex justify-between items-center p-6 border-b border-border">
              <Link
                href="/"
                className="flex items-center gap-3 font-bold text-xl text-foreground"
                onClick={() => setIsSheetOpen(false)}
              >
                <HeaderLogo />
                <span>(X)yzz.</span>
              </Link>
              <SheetClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground/80 hover:text-foreground hover:bg-foreground/10 rounded-full"
                >
                  <XIcon className="h-6 w-6" />
                  <span className="sr-only">Fermer le menu</span>
                </Button>
              </SheetClose>
            </div>
            <div className="flex-1 overflow-y-auto">
              <nav className="flex flex-col gap-2 p-6 text-left">
                  <Accordion type="multiple" className="w-full space-y-4">
                      <AccordionItem value="discover" className="border-none">
                          <AccordionTrigger className="text-2xl font-medium hover:text-accent transition-colors py-2 hover:no-underline">
                              Découvrir
                          </AccordionTrigger>
                          <AccordionContent className="pl-4 pt-2">
                              <div className="flex flex-col gap-1">
                                  {[...ecosystemLinks, ...cloudServicesLinks.slice(0,4)].map((link) => (
                                      <Link href={link.href} key={link.href} onClick={() => setIsSheetOpen(false)}>
                                          <div className="group flex items-center gap-3 p-3 rounded-lg hover:bg-foreground/10 transition-colors">
                                              <link.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                              <span className="text-lg font-medium">{link.label}</span>
                                          </div>
                                      </Link>
                                  ))}
                              </div>
                          </AccordionContent>
                      </AccordionItem>
                      <Link href="/store" onClick={() => setIsSheetOpen(false)} className="w-full text-left text-2xl font-medium hover:text-accent transition-colors py-4 flex items-center">Boutique</Link>
                      <Link href="/tools" onClick={() => setIsSheetOpen(false)} className="w-full text-left text-2xl font-medium hover:text-accent transition-colors py-4 flex items-center">Outils</Link>
                      <AccordionItem value="community" className="border-none">
                           <AccordionTrigger className="text-2xl font-medium hover:text-accent transition-colors py-2 hover:no-underline">
                              Communauté
                          </AccordionTrigger>
                          <AccordionContent className="pl-4 pt-2">
                              <div className="flex flex-col gap-1">
                                  {communityLinks.map((link) => (
                                      <Link href={link.href} key={link.href} onClick={() => setIsSheetOpen(false)}>
                                          <div className="group flex items-center gap-3 p-3 rounded-lg hover:bg-foreground/10 transition-colors">
                                              <link.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                              <span className="text-lg font-medium">{link.label}</span>
                                          </div>
                                      </Link>
                                  ))}
                              </div>
                          </AccordionContent>
                      </AccordionItem>
                </Accordion>
              </nav>
            </div>
            <div className="p-6 mt-auto border-t border-border flex flex-col gap-4">
              {isClient && (
                  <>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Thème</span>
                        <ThemeToggle />
                      </div>
                      {user ? (
                          <div className='flex flex-col gap-4'>
                              <Button asChild variant="outline" className="text-lg h-12 rounded-full">
                                <Link href="/account">Mon Compte</Link>
                              </Button>
                          </div>
                      ) : (
                          <Button className="text-lg h-12 rounded-full" asChild>
                            <Link href="/login">Accéder à mon espace</Link>
                          </Button>
                      )}
                  </>
              )}
            </div>
          </SheetContent>
        </Sheet>
    )
}
