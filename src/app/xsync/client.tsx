
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Laptop, Smartphone, Server, Wifi, CheckCircle, XCircle, Clock, MoreHorizontal, Link as LinkIcon, PlusCircle, Edit, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const initialDevices = [
    { id: 'dev-1', name: 'Station X-1 (Actuel)', type: 'desktop', status: 'Connecté', lastSync: 'il y a 2 minutes', icon: Laptop },
    { id: 'dev-2', name: 'X-Book Pro', type: 'laptop', status: 'Connecté', lastSync: 'il y a 1 heure', icon: Smartphone },
    { id: 'dev-3', name: 'Serveur de Rendu', type: 'server', status: 'Déconnecté', lastSync: 'il y a 3 jours', icon: Server },
    { id: 'dev-4', name: 'iPhone 16 Pro', type: 'mobile', status: 'En attente', lastSync: 'il y a 5 minutes', icon: Smartphone },
];

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Connecté':
            return <Badge className="bg-green-500/10 text-green-400 border-green-500/20"><CheckCircle className="mr-1 h-3 w-3" />{status}</Badge>;
        case 'Déconnecté':
             return <Badge variant="destructive" className="bg-red-500/10 text-red-400 border-red-500/20"><XCircle className="mr-1 h-3 w-3" />{status}</Badge>;
        case 'En attente':
            return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20"><Clock className="mr-1 h-3 w-3" />{status}</Badge>;
        default:
            return <Badge variant="secondary">{status}</Badge>;
    }
};

export default function XSyncClient() {
    const { toast } = useToast();
    const [devices, setDevices] = useState(initialDevices);
    const [deviceToDelete, setDeviceToDelete] = useState<typeof initialDevices[0] | null>(null);

    const connectedDevices = devices.filter(d => d.status === 'Connecté' || d.status === 'Déconnecté');
    const pendingDevices = devices.filter(d => d.status === 'En attente');
    
    const copyLink = () => {
        navigator.clipboard.writeText("https://xyzz.ai/connect?token=xyz123");
        toast({ title: "Lien copié !", description: "Le lien de connexion a été copié dans le presse-papiers."});
    };
    
    const authorizeDevice = (id: string) => {
        setDevices(prev => prev.map(d => d.id === id ? { ...d, status: 'Connecté' } : d));
        toast({ title: "Appareil autorisé", description: "L'appareil a maintenant accès à votre compte." });
    };

    const handleDisconnect = () => {
        if (!deviceToDelete) return;
        setDevices(prev => prev.filter(d => d.id !== deviceToDelete.id));
        toast({ title: "Appareil déconnecté", description: `L'accès pour ${deviceToDelete.name} a été révoqué.` });
        setDeviceToDelete(null);
    };

    return (
        <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="glass-card">
                    <CardHeader>
                         <CardTitle className="flex items-center gap-3">
                           <Wifi className="h-6 w-6 text-primary"/>
                           <span>Statut de la Synchronisation</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                         <div className="flex items-center justify-center gap-4 p-6 rounded-lg bg-green-500/10 border border-green-500/20">
                             <CheckCircle className="h-8 w-8 text-green-400"/>
                             <div>
                                 <p className="font-bold text-green-300">Synchronisation Active</p>
                                 <p className="text-xs text-green-400/80">Tous vos appareils sont à jour.</p>
                             </div>
                         </div>
                    </CardContent>
                </Card>
                 <Card className="glass-card md:col-span-2 lg:col-span-1">
                    <CardHeader>
                         <CardTitle className="flex items-center gap-3">
                           <PlusCircle className="h-6 w-6 text-primary"/>
                           <span>Ajouter un Appareil</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">Utilisez ce lien sécurisé pour connecter un nouvel appareil à votre compte (X)cloud.</p>
                        <Button className="w-full" onClick={copyLink}>
                            <LinkIcon className="mr-2 h-4 w-4"/>
                            Copier le lien de connexion
                        </Button>
                    </CardContent>
                </Card>
                 {pendingDevices.length > 0 && (
                    <Card className="glass-card lg:col-span-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                               <Clock className="h-6 w-6 text-yellow-400"/>
                               <span>Appareils en Attente</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {pendingDevices.map(device => (
                                <div key={device.id} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                                    <div className="flex items-center gap-2">
                                        <device.icon className="h-6 w-6"/>
                                        <p className="text-sm font-medium">{device.name}</p>
                                    </div>
                                    <Button size="sm" onClick={() => authorizeDevice(device.id)}>Autoriser</Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                 )}
            </div>

            <div>
                <h2 className="text-3xl font-bold">Appareils Connectés</h2>
                <p className="text-muted-foreground">Gérez les appareils synchronisés avec votre compte (X)cloud.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {connectedDevices.map((device, index) => (
                    <motion.div
                        key={device.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <Card className="glass-card h-full flex flex-col">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
                                            <device.icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{device.name}</CardTitle>
                                            <CardDescription className="text-xs">Dernière synchro : {device.lastSync}</CardDescription>
                                        </div>
                                    </div>
                                     <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 -mt-2">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-48 p-1 glass-card">
                                            <Button variant="ghost" size="sm" className="w-full justify-start"><Edit className="mr-2 h-4 w-4"/>Renommer</Button>
                                            <Button variant="ghost" size="sm" className="w-full justify-start text-destructive hover:text-destructive" onClick={() => setDeviceToDelete(device)}>
                                                <Trash2 className="mr-2 h-4 w-4"/>Déconnecter
                                            </Button>
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                {getStatusBadge(device.status)}
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

             <AlertDialog open={!!deviceToDelete} onOpenChange={(open) => !open && setDeviceToDelete(null)}>
                <AlertDialogContent className="glass-card">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Déconnecter "{deviceToDelete?.name}" ?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Cet appareil perdra l'accès à votre compte (X)cloud et à vos fichiers synchronisés. Cette action est réversible en utilisant un nouveau lien de connexion.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDisconnect} className="bg-destructive hover:bg-destructive/90">Déconnecter</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
