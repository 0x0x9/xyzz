
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Shield, Fingerprint, Lock, CheckCircle, Smartphone, MessageSquare, MoreHorizontal, Edit, Trash2, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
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

const initialAssets = [
    { id: 'asset-01', name: 'Nébuleuse Pourpre - V2', type: 'Image', date: '2024-08-10', status: 'Certifié' },
    { id: 'asset-02', name: 'Script "Cosmos"', type: 'Document', date: '2024-08-09', status: 'Certifié' },
    { id: 'asset-03', name: 'Ambiance Sonore "Forêt de Cristal"', type: 'Audio', date: '2024-08-08', status: 'En attente' },
];

const initialPermissions = [
    { id: 'perm-01', asset: 'Nébuleuse Pourpre - V2', user: 'Alice Martin', role: 'Lecteur' },
    { id: 'perm-02', asset: 'Script "Cosmos"', user: 'Studio Nebula', role: 'Éditeur' },
];

export default function XVaultClient() {
    const { toast } = useToast();
    const [assets, setAssets] = useState(initialAssets);
    const [permissions, setPermissions] = useState(initialPermissions);
    const [mfaEnabled, setMfaEnabled] = useState(true);
    const [mfaMethod, setMfaMethod] = useState('app');

    const [itemToCertify, setItemToCertify] = useState<string | null>(null);
    const [itemToRevoke, setItemToRevoke] = useState<string | null>(null);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);


    const handleCertify = () => {
        if (!itemToCertify) return;
        setAssets(prevAssets => prevAssets.map(asset => 
            asset.id === itemToCertify ? { ...asset, status: 'Certifié' } : asset
        ));
        toast({
            title: "Certification réussie !",
            description: `L'actif a été ancré de manière sécurisée.`,
        });
        setItemToCertify(null);
    };

    const handleRevoke = () => {
        if (!itemToRevoke) return;
        setPermissions(prev => prev.filter(p => p.id !== itemToRevoke));
        toast({ title: "Accès révoqué", description: "La permission a été supprimée." });
        setItemToRevoke(null);
    };

    const handleDelete = () => {
        if (!itemToDelete) return;
        setAssets(prev => prev.filter(a => a.id !== itemToDelete));
        toast({ title: "Actif supprimé", description: "L'actif a été retiré de votre coffre-fort." });
        setItemToDelete(null);
    };


    return (
        <div className="w-full max-w-6xl mx-auto space-y-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                            <Fingerprint className="h-6 w-6 text-primary" />
                            <span>Certificats d'Authenticité</span>
                        </CardTitle>
                        <CardDescription>
                            Ancrez vos créations pour prouver leur origine et leur propriété.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Création</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Statut</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {assets.map(asset => (
                                    <TableRow key={asset.id}>
                                        <TableCell className="font-medium">{asset.name}</TableCell>
                                        <TableCell>{asset.type}</TableCell>
                                        <TableCell>{asset.date}</TableCell>
                                        <TableCell>
                                            <Badge variant={asset.status === 'Certifié' ? 'default' : 'secondary'} className={asset.status === 'Certifié' ? 'bg-green-500/10 text-green-400 border-green-500/20' : ''}>
                                                {asset.status === 'Certifié' && <CheckCircle className="mr-1 h-3 w-3" />}
                                                {asset.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {asset.status === 'En attente' ? (
                                                <Button variant="outline" size="sm" onClick={() => setItemToCertify(asset.id)}>
                                                    Certifier
                                                </Button>
                                            ) : (
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-40 p-1 glass-card">
                                                        <Button variant="ghost" size="sm" className="w-full justify-start"><Share2 className="h-4 w-4 mr-2"/>Partager</Button>
                                                        <Button variant="ghost" size="sm" className="w-full justify-start text-destructive hover:text-destructive" onClick={() => setItemToDelete(asset.id)}><Trash2 className="h-4 w-4 mr-2"/>Supprimer</Button>
                                                    </PopoverContent>
                                                </Popover>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                 <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <Card className="glass-card h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                <Lock className="h-6 w-6 text-primary" />
                                <span>Authentification du Compte</span>
                            </CardTitle>
                            <CardDescription>
                                Renforcez la sécurité de votre compte (X)yzz.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border">
                                <Label htmlFor="mfa-switch" className="font-semibold">
                                    Authentification Multi-Facteurs (MFA)
                                </Label>
                                <Switch id="mfa-switch" checked={mfaEnabled} onCheckedChange={setMfaEnabled} />
                            </div>
                            <AnimatePresence>
                            {mfaEnabled && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="space-y-4 overflow-hidden"
                                >
                                    <p className="text-sm text-muted-foreground">Méthode de vérification préférée :</p>
                                    <div className="flex gap-4">
                                        <Button variant={mfaMethod === 'app' ? 'secondary' : 'outline'} onClick={() => setMfaMethod('app')} className="flex-1 gap-2">
                                            <Smartphone className="h-4 w-4" /> App d'authentification
                                        </Button>
                                         <Button variant={mfaMethod === 'sms' ? 'secondary' : 'outline'} onClick={() => setMfaMethod('sms')} className="flex-1 gap-2">
                                            <MessageSquare className="h-4 w-4" /> SMS
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                            </AnimatePresence>
                        </CardContent>
                    </Card>
                </motion.div>
                 <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <Card className="glass-card h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                <Shield className="h-6 w-6 text-primary" />
                                <span>Contrôle d'Accès</span>
                            </CardTitle>
                             <CardDescription>
                                Gérez qui peut voir et interagir avec vos créations.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                             {permissions.map(perm => (
                                <div key={perm.id} className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border text-sm">
                                    <div>
                                        <p><span className="font-semibold">{perm.user}</span> a un accès <span className="text-primary">{perm.role}</span></p>
                                        <p className="text-xs text-muted-foreground">sur "{perm.asset}"</p>
                                    </div>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-40 p-1 glass-card">
                                            <Button variant="ghost" size="sm" className="w-full justify-start"><Edit className="h-4 w-4 mr-2"/> Modifier</Button>
                                            <Button variant="ghost" size="sm" className="w-full justify-start text-destructive hover:text-destructive" onClick={() => setItemToRevoke(perm.id)}><Trash2 className="h-4 w-4 mr-2"/> Révoquer</Button>
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                 </motion.div>
            </div>
            
            <AlertDialog open={!!itemToCertify} onOpenChange={(open) => !open && setItemToCertify(null)}>
                <AlertDialogContent className="glass-card">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Confirmer la certification ?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Cette action créera une empreinte numérique unique pour cet actif, prouvant son authenticité. L'opération est irréversible.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={handleCertify}>Certifier</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

             <AlertDialog open={!!itemToRevoke} onOpenChange={(open) => !open && setItemToRevoke(null)}>
                <AlertDialogContent className="glass-card">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Révoquer l'accès ?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer cette permission ? L'utilisateur n'aura plus accès à cet actif.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={handleRevoke} className="bg-destructive hover:bg-destructive/90">Révoquer</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            
            <AlertDialog open={!!itemToDelete} onOpenChange={(open) => !open && setItemToDelete(null)}>
                <AlertDialogContent className="glass-card">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Supprimer cet actif ?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Cette action est définitive. L'actif sera supprimé de votre coffre-fort. La certification (si elle existe) restera sur la chaîne, mais le fichier ne sera plus lié.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Supprimer</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
