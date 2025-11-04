
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Podcast, Bot, Play, Download, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateCast } from '@/app/actions';
import type { GenerateCastOutput } from '@/ai/types';

export default function XCastApp() {
    const [script, setScript] = useState("Narrateur: Bienvenue dans le monde de demain.\nPersonnage A: Es-tu sûr que c'est une bonne idée ?\nPersonnage B: L'avenir appartient aux audacieux.");
    const [result, setResult] = useState<GenerateCastOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await generateCast({ script });
            setResult(res);
            toast({ title: "Production terminée !", description: "Votre projet audio est prêt." });
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Erreur', description: error.message });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="h-full w-full bg-transparent overflow-y-auto no-scrollbar p-6">
            <div className="w-full max-w-4xl mx-auto space-y-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Podcast className="h-6 w-6 text-primary"/> Studio de Podcast IA</CardTitle>
                            <CardDescription>Collez votre script, et laissez (X)cast préparer la production.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea 
                                value={script}
                                onChange={(e) => setScript(e.target.value)}
                                placeholder="Votre script ici..."
                                rows={8}
                                className="bg-background/50"
                                required
                            />
                        </CardContent>
                        <CardContent>
                             <Button type="submit" disabled={isLoading} className="w-full">
                                {isLoading ? "Production en cours..." : "Lancer la production"}
                                <Sparkles className="ml-2 h-4 w-4"/>
                            </Button>
                        </CardContent>
                    </Card>
                </form>

                {result && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>Plan de Production</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {result.segments.map((segment, index) => (
                                    <div key={index} className="p-4 rounded-lg bg-black/10 border border-border/50">
                                        <div className="flex justify-between items-center mb-2">
                                            <p className="font-semibold text-primary">{segment.speaker}</p>
                                            <p className="text-xs text-muted-foreground">{result.voices.find(v => v.speaker === segment.speaker)?.style}</p>
                                        </div>
                                        <p className="italic text-muted-foreground">"{segment.text}"</p>
                                        {segment.sfx && <p className="text-xs text-cyan-400 mt-2">Effet Sonore: {segment.sfx}</p>}
                                    </div>
                                ))}
                            </CardContent>
                            <CardContent>
                                <Button className="w-full"><Play className="mr-2 h-4 w-4"/> Pré-écouter l'épisode (simulé)</Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
