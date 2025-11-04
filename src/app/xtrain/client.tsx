
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Clock, MoreHorizontal, BrainCircuit, Upload, Rocket, Brain, ShoppingCart, Plus, GitBranch, Package } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const myModels = [
    { id: 'model-1', name: 'Voix Narrative Douce', baseModel: '(X)voice v2', dataset: 'mon_dataset_voix.zip', status: 'Actif', accuracy: '98.7%' },
    { id: 'model-2', name: 'Style Visuel "Néonoir"', baseModel: '(X)image v3', dataset: 'images_cyberpunk.zip', status: 'Actif', accuracy: '92.1%' },
    { id: 'model-3', name: 'Ton de Rédacteur Tech', baseModel: '(X)texte v1.5', dataset: 'articles_tech.txt', status: 'Entraînement', progress: 65 },
];

const trainingJobs = [
    { id: 'job-123', modelName: 'Ton de Rédacteur Tech', status: 'En cours', started: 'il y a 20 minutes', progress: 65 },
    { id: 'job-122', modelName: 'Analyse de Code Python', status: 'Terminé', started: 'il y a 2 heures', duration: '15m 32s' },
    { id: 'job-121', modelName: 'Génération de Textures 4K', status: 'Échoué', started: 'il y a 5 heures', duration: '5m 10s' },
];

const marketModels = [
    { id: 'market-1', name: 'Générateur de Fables', author: '@StoryWeaver', description: 'Un modèle fine-tuné pour écrire des fables courtes dans un style classique.', icon: Brain },
    { id: 'market-2', name: 'Coloriste de BD Américaine', author: '@ComicsDAO', description: 'Applique un style de colorisation "comic book" des années 90 à n\'importe quelle image.', icon: Package },
];

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Actif': case 'Terminé': return <Badge className="bg-green-500/10 text-green-400 border-green-500/20"><CheckCircle className="mr-1 h-3 w-3" />{status}</Badge>;
        case 'Entraînement': case 'En cours': return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20"><Clock className="mr-1 h-3 w-3" />{status}</Badge>;
        case 'Échoué': return <Badge variant="destructive"><XCircle className="mr-1 h-3 w-3" />{status}</Badge>;
        default: return <Badge variant="secondary">{status}</Badge>;
    }
};

export default function XTrainClient() {
    return (
        <Card className="glass-card w-full max-w-6xl mx-auto p-0">
            <Tabs defaultValue="my-models" className="flex flex-col md:flex-row min-h-[70vh]">
                <TabsList className="flex md:flex-col h-auto justify-start p-4 bg-black/10 md:border-r border-b md:border-b-0 border-white/10 w-full md:w-64">
                    <TabsTrigger value="my-models" className="justify-start gap-2"><BrainCircuit className="h-4 w-4" />Mes Modèles</TabsTrigger>
                    <TabsTrigger value="training-jobs" className="justify-start gap-2"><Rocket className="h-4 w-4" />Tâches d'Entraînement</TabsTrigger>
                    <TabsTrigger value="marketplace" className="justify-start gap-2"><ShoppingCart className="h-4 w-4" />Marketplace</TabsTrigger>
                </TabsList>
                
                <div className="flex-1 p-6 min-w-0">
                    <TabsContent value="my-models">
                        <CardHeader className="p-0 mb-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle>Mes Modèles Fine-Tunés</CardTitle>
                                    <CardDescription>Vos intelligences artificielles personnalisées.</CardDescription>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild><Button><Plus className="mr-2 h-4 w-4"/>Nouvel Entraînement</Button></DialogTrigger>
                                    <DialogContent className="glass-card">
                                        <DialogHeader>
                                            <DialogTitle>Lancer une nouvelle tâche d'entraînement</DialogTitle>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4">
                                            <div className="space-y-2"><Label htmlFor="model-name">Nom du Modèle</Label><Input id="model-name" placeholder="Ex: Mon Traducteur Français-Anglais" /></div>
                                            <div className="space-y-2"><Label htmlFor="base-model">Modèle de Base</Label>
                                                <Select><SelectTrigger id="base-model"><SelectValue placeholder="Choisir un modèle de base..." /></SelectTrigger>
                                                    <SelectContent><SelectItem value="x-text">Texte v2</SelectItem><SelectItem value="x-image">Image v3</SelectItem></SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-2"><Label htmlFor="dataset">Dataset d'entraînement</Label><Input id="dataset" type="file" /></div>
                                        </div>
                                        <DialogFooter><Button type="submit">Lancer</Button></DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </CardHeader>
                        <Card className="glass-card"><Table><TableHeader><TableRow><TableHead>Nom</TableHead><TableHead>Modèle de base</TableHead><TableHead>Dataset</TableHead><TableHead>Statut</TableHead><TableHead>Précision</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {myModels.map(model => (
                                    <TableRow key={model.id}>
                                        <TableCell className="font-medium">{model.name}</TableCell>
                                        <TableCell>{model.baseModel}</TableCell>
                                        <TableCell>{model.dataset}</TableCell>
                                        <TableCell>{model.status === 'Entraînement' ? <div className="flex items-center gap-2">{getStatusBadge(model.status)} <Progress value={model.progress} className="w-20 h-2 bg-muted/50" /></div> : getStatusBadge(model.status)}</TableCell>
                                        <TableCell>{model.accuracy}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table></Card>
                    </TabsContent>
                    <TabsContent value="training-jobs">
                         <CardHeader className="p-0 mb-6"><CardTitle>Tâches d'Entraînement</CardTitle><CardDescription>Historique de vos sessions d'entraînement.</CardDescription></CardHeader>
                         <Card className="glass-card"><Table><TableHeader><TableRow><TableHead>Modèle</TableHead><TableHead>Statut</TableHead><TableHead>Démarré</TableHead><TableHead>Durée</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {trainingJobs.map(job => (
                                    <TableRow key={job.id}>
                                        <TableCell className="font-medium">{job.modelName}</TableCell>
                                        <TableCell>{getStatusBadge(job.status)}</TableCell>
                                        <TableCell>{job.started}</TableCell>
                                        <TableCell>{job.duration}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table></Card>
                    </TabsContent>
                     <TabsContent value="marketplace">
                         <CardHeader className="p-0 mb-6"><CardTitle>Marketplace de Modèles</CardTitle><CardDescription>Découvrez et partagez des IA spécialisées créées par la communauté.</CardDescription></CardHeader>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {marketModels.map(model => (
                                <Card key={model.id} className="glass-card bg-background/50">
                                    <CardHeader><div className="flex items-center gap-3"><div className="p-2 bg-primary/10 rounded-lg border border-primary/20"><model.icon className="h-5 w-5 text-primary"/></div><CardTitle className="text-lg">{model.name}</CardTitle></div></CardHeader>
                                    <CardContent><p className="text-sm text-muted-foreground">{model.description}</p></CardContent>
                                    <CardFooter><Button variant="outline" className="w-full">Installer</Button></CardFooter>
                                </Card>
                            ))}
                         </div>
                    </TabsContent>
                </div>
            </Tabs>
        </Card>
    );
}
