
'use client';

import { useState } from 'react';
import { Send, Sparkles, Bot, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { DialogContent } from '@/components/ui/dialog';

export function OriaCopilot({ onClose, projectContext, softwareName }: { onClose: () => void, projectContext: any, softwareName: string }) {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [response, setResponse] = useState('');
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;
        
        setIsLoading(true);
        setResponse('');
        // Simulate AI call
        await new Promise(res => setTimeout(res, 1500));

        let aiResponse = "Je ne suis pas sûr de comprendre. Pourriez-vous reformuler ?";
        if (prompt.toLowerCase().includes('musique')) {
            aiResponse = "Pour une scène de poursuite, je suggère une musique électronique avec un tempo rapide (environ 140 BPM). Des artistes comme 'Carpenter Brut' pourraient être de bonnes références.";
        } else if (prompt.toLowerCase().includes('transition')) {
            aiResponse = "Un 'match cut' pourrait être très efficace. Par exemple, coupez d'un plan large à un plan sur un détail qui a la même forme.";
        } else if (prompt.toLowerCase().includes('droits')) {
            aiResponse = "Le clip 'Ambiance_Urbaine_Nuit.mp4' provient de notre bibliothèque libre de droits. Vous pouvez l'utiliser sans restriction.";
        } else if (prompt.toLowerCase().includes('bouton')) {
            aiResponse = "Pour rendre le bouton plus visible, vous pourriez augmenter son 'padding', utiliser une couleur de fond plus contrastée issue de votre palette, et ajouter une légère ombre portée.";
        }
        
        setResponse(aiResponse);
        setIsLoading(false);
        setPrompt('');
    };

    return (
        <DialogContent className="glass-card max-w-lg">
             <CardHeader className="text-center p-0 pt-6">
                 <div className="inline-block p-4 bg-purple-600/20 rounded-2xl border border-purple-500/50 w-fit mx-auto">
                    <Bot className="w-8 h-8 text-purple-400"/>
                 </div>
                 <CardTitle className="text-2xl mt-4">Mode Copilote</CardTitle>
                 <CardDescription>
                    Oria vous assiste pendant que vous travaillez sur {softwareName}.
                 </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
                 <Card className="glass-card text-left bg-black/10">
                     <CardHeader className="p-4">
                         <CardTitle className="text-base">Contexte du Projet</CardTitle>
                     </CardHeader>
                     <CardContent className="space-y-2 p-4 pt-0">
                        <div>
                             <Label className="text-xs uppercase text-muted-foreground">Titre</Label>
                            <p className="font-semibold text-sm">{projectContext.title}</p>
                        </div>
                        {projectContext.logline && (
                            <div>
                                <Label className="text-xs uppercase text-muted-foreground">Logline</Label>
                                <p className="text-xs text-muted-foreground">{projectContext.logline}</p>
                            </div>
                        )}
                     </CardContent>
                 </Card>

                 <div className="w-full mt-4">
                     <form onSubmit={handleSubmit} className="relative">
                        <Textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder={`Ex: Suggère une musique pour la scène 3...`}
                            rows={2}
                            className="bg-background/50 pr-12"
                            disabled={isLoading}
                        />
                        <Button
                            type="submit"
                            size="icon"
                            className="absolute bottom-2 right-2 h-8 w-8"
                            disabled={isLoading || !prompt}
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                     <AnimatePresence>
                        {(isLoading || response) && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                            >
                                <Separator className="my-4" />
                                <div className="text-sm p-3 bg-black/10 rounded-md">
                                    {isLoading ? (
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Oria réfléchit...
                                        </div>
                                    ) : (
                                        <p>{response}</p>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                 </div>
            </CardContent>
             <div className="px-6 pb-6">
                <Button variant="outline" className="w-full" onClick={onClose}>
                   Retourner au Builder
                </Button>
            </div>
        </DialogContent>
    );
}
