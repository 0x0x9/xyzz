
'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check, CheckCircle, Package, Users, ArrowRight, PackageCheck, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/hooks/use-cart-store';
import Link from 'next/link';
import { cn } from '@/lib/utils';


function SuccessClientContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();

  // Clear cart on component mount, this is where it would happen after a successful payment
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  const orderId = searchParams.get('order_id') || `xyzz-${Math.random().toString(36).substring(2, 9)}`;
  
  const trackingSteps = [
    { name: 'Commande validée', status: 'completed', icon: CheckCircle },
    { name: 'Préparation', status: 'in_progress', icon: Package },
    { name: 'Expédition', status: 'pending', icon: PackageCheck },
    { name: 'Livraison', status: 'pending', icon: Truck },
  ];

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 text-center">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } }
        }}
        className="max-w-2xl mx-auto"
      >
        <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
            className="w-24 h-24 bg-green-500/10 border-2 border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8"
        >
            <Check className="h-12 w-12 text-green-400" />
        </motion.div>

        <motion.h1
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 }}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight"
        >
          Merci pour votre commande !
        </motion.h1>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 }}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-4 text-lg text-muted-foreground"
        >
          Votre aventure créative commence maintenant. Vous recevrez bientôt un e-mail de confirmation.
        </motion.p>
        
        <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 }}}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mt-6 text-sm text-muted-foreground"
        >
            Numéro de commande : <span className="font-mono text-foreground">{orderId}</span>
        </motion.div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
        className="mt-16 max-w-5xl mx-auto"
      >
        <Card className="glass-card text-left">
            <CardHeader>
                <CardTitle>Suivi de votre commande</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative">
                    <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-border -ml-[1px]" aria-hidden="true" />
                    <ul className="space-y-8">
                       {trackingSteps.map((step, index) => {
                            const isCompleted = step.status === 'completed';
                            const isInProgress = step.status === 'in_progress';

                            return (
                                <li key={step.name} className="relative flex items-start gap-4">
                                     <div className={cn(
                                        "flex h-12 w-12 items-center justify-center rounded-full border-2",
                                        isCompleted ? "bg-green-500/10 border-green-500/30 text-green-400" 
                                          : isInProgress ? "bg-primary/10 border-primary/30 text-primary animate-pulse"
                                          : "bg-muted/50 border-border text-muted-foreground"
                                     )}>
                                        <step.icon className="h-6 w-6" />
                                     </div>
                                     <div>
                                        <p className={cn("font-semibold", !isCompleted && !isInProgress && "text-muted-foreground")}>{step.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                          {isCompleted ? "Terminé" : isInProgress ? "En cours" : "En attente"}
                                        </p>
                                     </div>
                                </li>
                            )
                       })}
                    </ul>
                </div>
            </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
      >
        <Card className="glass-card text-left">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Package className="h-6 w-6 text-primary" />
              Prochaines Étapes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
             <div className="flex items-start gap-3">
              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
              <span>Un e-mail de confirmation vous a été envoyé.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
              <span>Nous préparons votre commande pour l'expédition.</span>
            </div>
             <div className="flex items-start gap-3">
              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
              <span>Vous recevrez un numéro de suivi dès que votre colis sera expédié.</span>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card text-left md:col-span-2">
           <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Users className="h-6 w-6 text-primary" />
              Pendant que vous attendez...
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <Button variant="outline" asChild className="justify-start text-left h-auto py-3">
                <Link href="/account">
                    Accéder à votre compte
                    <ArrowRight className="ml-auto h-4 w-4" />
                </Link>
             </Button>
             <Button variant="outline" asChild className="justify-start text-left h-auto py-3">
                <Link href="/community">
                    Rejoindre la communauté
                    <ArrowRight className="ml-auto h-4 w-4" />
                </Link>
             </Button>
              <Button variant="outline" asChild className="justify-start text-left h-auto py-3">
                <Link href="/tools">
                    Explorer les outils (X)OS
                    <ArrowRight className="ml-auto h-4 w-4" />
                </Link>
             </Button>
              <Button variant="outline" asChild className="justify-start text-left h-auto py-3">
                <Link href="/store">
                    Continuer vos achats
                    <ArrowRight className="ml-auto h-4 w-4" />
                </Link>
             </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}


export default function SuccessClient() {
    return (
        <Suspense fallback={<div>Chargement...</div>}>
            <SuccessClientContent />
        </Suspense>
    )
}
