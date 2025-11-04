
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, FileText, ArrowRight, ShoppingBag, ShoppingCart } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import Link from 'next/link';

const mockOrders = [
    { 
      id: 'xyzz-7a9b2c', 
      date: '2024-07-20', 
      total: '2999.00', 
      status: 'Livré', 
      items: [{ name: '(X)-alpha', image: '/images/store/x-alpha.webp'}] 
    },
    { 
      id: 'xyzz-3f8e1d', 
      date: '2024-07-15', 
      total: '299.00', 
      status: 'Livré', 
      items: [{ name: 'Abonnement XOS Pro (1 an)', image: '/images/store/xos-pro.webp'}]
    },
    {
      id: 'xyzz-e5h4j2', 
      date: '2024-06-28', 
      total: '499.00', 
      status: 'Livré', 
      items: [{ name: 'X-Pen', image: '/images/store/x-pen.webp'}]
    },
    {
      id: 'xyzz-9k2l4m', 
      date: '2024-08-01', 
      total: '4499.00', 
      status: 'En cours de préparation', 
      items: [{ name: '(X)-fi', image: '/images/store/x-phi-1.webp'}]
    },
];

const getStatusStyles = (status: string) => {
    switch (status) {
        case 'Livré':
            return 'bg-green-500/10 text-green-400 border-green-500/20';
        case 'En cours de préparation':
            return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
        case 'Expédié':
            return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
        default:
            return 'bg-muted text-muted-foreground';
    }
};

export default function OrdersClient() {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-center sm:text-left">
            <h1 className="text-3xl md:text-4xl font-bold">Historique des commandes</h1>
            <p className="text-muted-foreground mt-2">
            Retrouvez ici toutes vos commandes passées sur (X)yzz.ai.
            </p>
        </div>
        <Button asChild variant="outline">
            <Link href="/cart">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Retour au panier
            </Link>
        </Button>
      </div>

      <div className="space-y-6">
        {mockOrders.map((order, index) => (
            <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
            >
                <Card className="glass-card">
                    <CardHeader className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                        <div>
                            <p className="text-xs text-muted-foreground">Commande</p>
                            <p className="font-mono text-sm">{order.id}</p>
                        </div>
                         <div>
                            <p className="text-xs text-muted-foreground">Date</p>
                            <p className="font-medium text-sm">{format(new Date(order.date), "dd MMMM yyyy", { locale: fr })}</p>
                        </div>
                         <div>
                            <p className="text-xs text-muted-foreground">Total</p>
                            <p className="font-medium text-sm">{order.total}€</p>
                        </div>
                        <div className="flex justify-end">
                             <Button asChild variant="outline">
                                <Link href={`/order/success?order_id=${order.id}`}>
                                    Suivre
                                    <ArrowRight className="ml-2 h-4 w-4"/>
                                </Link>
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between border-t border-border pt-4">
                           <div className="flex items-center gap-4">
                                {order.items.map(item => (
                                    <div key={item.name} className="flex items-center gap-2">
                                        <div className="w-12 h-12 rounded-lg bg-black/20 p-1">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                        </div>
                                        <p className="font-semibold text-sm">{item.name}</p>
                                    </div>
                                ))}
                           </div>
                           <Badge className={getStatusStyles(order.status)}>{order.status}</Badge>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        ))}
         {mockOrders.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed border-border rounded-2xl">
                <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <h3 className="mt-4 text-xl font-semibold">Aucune commande</h3>
                <p className="mt-2 text-muted-foreground">Vous n'avez pas encore passé de commande.</p>
                <Button asChild className="mt-6">
                    <Link href="/store">Visiter la boutique</Link>
                </Button>
            </div>
         )}
      </div>
    </div>
  );
}

    