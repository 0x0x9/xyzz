

'use client';

import { useCart } from "@/hooks/use-cart-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Trash2, ShoppingCart, ArrowRight, Plus, Minus, Package, FileText, CheckCircle, Info, Settings, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useIsClient } from "@/hooks/use-is-client";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import type { Product } from "@/lib/products";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { PCConfigurator, type Configuration } from "@/components/ui/pc-configurator";
import { useToast } from "@/hooks/use-toast";
import { AnimatePresence, motion } from "framer-motion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


export type CartItem = Omit<Product, 'images'> & {
    image: string;
    cartItemId: string; 
    quantity: number;
    configuration?: Configuration;
};

function ProductDetailModal({ item }: { item: CartItem }) {
    return (
        <DialogContent className="glass-card sm:max-w-[625px]">
            <DialogHeader>
                <DialogTitle className="text-2xl">{item.name}</DialogTitle>
                <DialogDescription>{item.tagline || item.description}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
                <div className="relative aspect-video w-full rounded-lg bg-black/10 overflow-hidden">
                    <Image src={item.image} alt={item.name} fill className="object-contain p-4" />
                </div>
                {item.features && (
                    <div>
                        <h4 className="font-semibold mb-3">Avantages intégrés :</h4>
                        <ul className="space-y-2">
                            {item.features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3 text-sm">
                                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </DialogContent>
    )
}

function ProductConfigModal({
  item,
  open,
  onOpenChange,
}: {
  item: CartItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { toast } = useToast();
  const { updateItemConfiguration } = useCart();
  const [currentConfig, setCurrentConfig] = useState<Configuration | null>(item.configuration || null);
  const [currentPrice, setCurrentPrice] = useState(item.price);
  
  const handleConfigChange = (newConfig: Configuration, newPrice: number) => {
    setCurrentConfig(newConfig);
    setCurrentPrice(newPrice);
  };

  const handleSave = () => {
    if (currentConfig) {
      updateItemConfiguration(item.cartItemId, currentConfig, currentPrice);
      toast({
        title: "Configuration mise à jour",
        description: `La configuration de votre ${item.name} a été sauvegardée.`,
      });
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Modifier {item.name}</DialogTitle>
          <DialogDescription>
            Ajustez votre configuration ci-dessous.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[70vh] overflow-y-auto p-1 -mr-2 pr-4">
          <PCConfigurator
            product={item as Product}
            initialConfig={currentConfig}
            onConfigChange={handleConfigChange}
          />
        </div>
        <DialogFooter className="!justify-between items-center">
            <div className="text-xl font-bold">
                Total: {currentPrice.toFixed(2)}€
            </div>
            <div>
              <DialogClose asChild>
                <Button type="button" variant="ghost">Annuler</Button>
              </DialogClose>
              <Button type="button" onClick={handleSave}>Enregistrer les modifications</Button>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function CartClient() {
    const { items, total, itemCount, removeItem, addItem, decreaseItem } = useCart();
    const isClient = useIsClient();
    const [selectedDetailItem, setSelectedDetailItem] = useState<CartItem | null>(null);
    const [selectedConfigItem, setSelectedConfigItem] = useState<CartItem | null>(null);

    const shippingCost = 0; // Livraison gratuite
    const finalTotal = total + shippingCost;
    
    if (!isClient) {
        return (
            <div className="max-w-4xl mx-auto text-center">
                <p>Chargement du panier...</p>
            </div>
        )
    }

    if (itemCount === 0) {
        return (
             <div className="max-w-4xl mx-auto text-center py-20 border-2 border-dashed border-border rounded-2xl">
                <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground/50" />
                <h3 className="mt-6 text-2xl font-semibold">Votre panier est vide</h3>
                <p className="mt-2 text-muted-foreground">Explorez notre boutique pour trouver les outils de vos futurs projets.</p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button asChild>
                        <Link href="/store">Visiter la boutique</Link>
                    </Button>
                    <Button asChild variant="outline">
                        <Link href="/account/orders">Voir mes commandes</Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <>
            <Dialog onOpenChange={(isOpen) => !isOpen && setSelectedDetailItem(null)}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
                    <div className="lg:col-span-2">
                        <h1 className="text-3xl font-bold mb-6">Votre Panier ({itemCount})</h1>
                        <Card className="glass-card">
                             <Table>
                                <TableHeader>
                                    <TableRow className="border-b-border/50">
                                        <TableHead className="w-1/2">Produit</TableHead>
                                        <TableHead>Quantité</TableHead>
                                        <TableHead>Total</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                <AnimatePresence>
                                {items.map(item => (
                                    <motion.tr layout key={item.cartItemId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b-border/20">
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-border">
                                                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                                                </div>
                                                <div>
                                                    <p className="font-semibold">{item.name}</p>
                                                    <p className="text-sm text-muted-foreground">{item.configuration ? 'Configuré' : 'Standard'}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => decreaseItem(item.cartItemId)}><Minus className="h-4 w-4" /></Button>
                                                <span className="font-bold text-sm w-5 text-center">{item.quantity}</span>
                                                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => addItem(item)}><Plus className="h-4 w-4" /></Button>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-bold">
                                            {(item.price * item.quantity).toFixed(2)}€
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <TooltipProvider>
                                                 <div className="flex justify-end items-center">
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                             <DialogTrigger asChild>
                                                                <Button variant="ghost" size="icon" onClick={() => setSelectedDetailItem(item)}>
                                                                    <Info className="h-4 w-4" />
                                                                </Button>
                                                             </DialogTrigger>
                                                        </TooltipTrigger>
                                                        <TooltipContent><p>Détails</p></TooltipContent>
                                                    </Tooltip>
                                                    {item.configurable && (
                                                        <Tooltip>
                                                            <TooltipTrigger asChild>
                                                                <Button variant="ghost" size="icon" onClick={() => setSelectedConfigItem(item)}>
                                                                    <Settings className="h-4 w-4" />
                                                                </Button>
                                                            </TooltipTrigger>
                                                            <TooltipContent><p>Modifier la configuration</p></TooltipContent>
                                                        </Tooltip>
                                                    )}
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.cartItemId)}>
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent><p>Supprimer</p></TooltipContent>
                                                    </Tooltip>
                                                </div>
                                            </TooltipProvider>
                                        </TableCell>
                                    </motion.tr>
                                ))}
                                </AnimatePresence>
                                </TableBody>
                             </Table>
                        </Card>
                    </div>
                    <div className="lg:col-span-1">
                        <div className="glass-card sticky top-28 rounded-2xl p-6">
                            <h2 className="text-2xl font-bold mb-4">Récapitulatif</h2>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Sous-total</span>
                                    <span>{total.toFixed(2)}€</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Livraison</span>
                                    <span>{shippingCost > 0 ? `${shippingCost.toFixed(2)}€` : 'Gratuite'}</span>
                                </div>
                            </div>
                            <Separator className="my-4 bg-border" />
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>{finalTotal.toFixed(2)}€</span>
                            </div>
                            <div className="mt-6">
                                <Button size="lg" className="w-full" asChild>
                                    <Link href="/checkout">Passer au paiement</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
                 {selectedDetailItem && <ProductDetailModal item={selectedDetailItem} />}
            </Dialog>
            {selectedConfigItem && (
                <ProductConfigModal 
                    item={selectedConfigItem} 
                    open={!!selectedConfigItem} 
                    onOpenChange={() => setSelectedConfigItem(null)} 
                />
            )}
        </>
    )
}
