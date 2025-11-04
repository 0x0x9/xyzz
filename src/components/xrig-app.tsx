
'use client';

import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Bone, Upload, Sparkles, Bot, Play } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateRig } from '@/app/actions';
import type { GenerateRigOutput } from '@/ai/types';
import GLTFViewer from './ui/gltf-viewer';

export default function XRigApp() {
    const [modelType, setModelType] = useState('humanoid');
    const [description, setDescription] = useState('');
    const [animations, setAnimations] = useState(['walk', 'run']);
    const [result, setResult] = useState<GenerateRigOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleAnimationChange = (anim: string, checked: boolean) => {
        setAnimations(prev => 
            checked ? [...prev, anim] : prev.filter(a => a !== anim)
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await generateRig({ modelType, description, animations });
            setResult(res);
            toast({ title: "Squelette et animations générés !", description: "Votre modèle est prêt à être animé." });
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Erreur', description: error.message });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-full w-full bg-background overflow-y-auto no-scrollbar p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Bone className="h-6 w-6 text-primary"/> Studio de Rigging IA</CardTitle>
                            <CardDescription>Donnez vie à vos modèles 3D en quelques clics.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Button type="button" variant="outline" className="w-full"><Upload className="mr-2 h-4 w-4"/> Charger un modèle 3D (.glb, .gltf)</Button>
                            <div>
                                <Label htmlFor="model-type">Type de modèle</Label>
                                <Select value={modelType} onValueChange={setModelType}>
                                    <SelectTrigger id="model-type" className="mt-1"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="humanoid">Humanoïde</SelectItem>
                                        <SelectItem value="quadruped">Quadrupède</SelectItem>
                                        <SelectItem value="other">Autre</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="description">Description du modèle</Label>
                                <Textarea 
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Ex: Un chevalier en armure lourde, un robot agile..."
                                    rows={3}
                                    className="bg-background/50 mt-1"
                                    required
                                />
                            </div>
                            <div>
                                <Label>Animations de base</Label>
                                <div className="grid grid-cols-2 gap-2 mt-2">
                                    {['walk', 'run', 'idle', 'jump'].map(anim => (
                                        <div key={anim} className="flex items-center space-x-2">
                                            <Checkbox id={anim} checked={animations.includes(anim)} onCheckedChange={(checked) => handleAnimationChange(anim, !!checked)} />
                                            <label htmlFor={anim} className="text-sm font-medium leading-none">{anim.charAt(0).toUpperCase() + anim.slice(1)}</label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                        <CardContent>
                             <Button type="submit" disabled={isLoading} className="w-full">
                                {isLoading ? "Analyse en cours..." : "Générer le Rig"}
                                <Sparkles className="ml-2 h-4 w-4"/>
                            </Button>
                        </CardContent>
                    </Card>
                </form>

                <div className="space-y-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle>Prévisualisation</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="aspect-square rounded-lg">
                                <Suspense fallback={<div>Chargement du modèle...</div>}>
                                    <GLTFViewer modelPath="/models/x-alpha.glb" autoRotate />
                                </Suspense>
                            </div>
                        </CardContent>
                    </Card>
                    {result && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <Card className="glass-card">
                                <CardHeader>
                                    <CardTitle>Animations Générées</CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-wrap gap-2">
                                    {result.animations.map(anim => (
                                        <Button key={anim.name} variant="secondary"><Play className="mr-2 h-4 w-4"/> {anim.name}</Button>
                                    ))}
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
