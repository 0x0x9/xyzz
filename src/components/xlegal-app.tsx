
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Scale, Download, Sparkles, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateLegal } from '@/app/actions';
import type { GenerateLegalOutput } from '@/ai/types';

export default function XLegalApp() {
    const [documentType, setDocumentType] = useState('nda');
    const [context, setContext] = useState('');
    const [result, setResult] = useState<GenerateLegalOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await generateLegal({ documentType, context });
            setResult(res);
            toast({ title: "Document généré !", description: "Votre document est prêt. N'oubliez pas de le faire valider." });
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Erreur', description: error.message });
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        if (result) {
            navigator.clipboard.writeText(result.content);
            toast({ description: "Contenu du document copié." });
        }
    };

    return (
        <div className="h-full w-full bg-background overflow-y-auto no-scrollbar p-6">
            <div className="w-full max-w-4xl mx-auto space-y-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Scale className="h-6 w-6 text-primary"/> Assistant Juridique IA</CardTitle>
                            <CardDescription>Générez des documents juridiques simples pour vos projets créatifs.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="doc-type">Type de document</Label>
                                <Select value={documentType} onValueChange={setDocumentType}>
                                    <SelectTrigger id="doc-type" className="mt-1 bg-background/50"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="nda">Accord de non-divulgation (NDA)</SelectItem>
                                        <SelectItem value="freelance-contract">Contrat de prestation de service</SelectItem>
                                        <SelectItem value="image-license">Licence d'utilisation d'image</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="context">Contexte et informations clés</Label>
                                <Textarea 
                                    id="context"
                                    value={context}
                                    onChange={(e) => setContext(e.target.value)}
                                    placeholder="Ex: Contrat entre le photographe Jean Dupont et l'entreprise Acme Corp pour une séance photo le 15/09/2024. Le livrable est de 10 photos retouchées. Le paiement est de 500€."
                                    rows={5}
                                    className="bg-background/50 mt-1"
                                    required
                                />
                            </div>
                        </CardContent>
                        <CardContent>
                             <Button type="submit" disabled={isLoading} className="w-full">
                                {isLoading ? "Génération..." : "Générer le document"}
                                <Sparkles className="ml-2 h-4 w-4"/>
                            </Button>
                        </CardContent>
                    </Card>
                </form>

                {result && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <Card className="glass-card">
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <CardTitle>Document Généré</CardTitle>
                                    <Button variant="outline" size="sm" onClick={handleCopy}><Copy className="mr-2 h-4 w-4"/>Copier</Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <Textarea readOnly value={result.content} rows={20} className="bg-black/10 font-mono text-xs"/>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
