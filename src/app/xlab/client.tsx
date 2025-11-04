'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlaskConical, Code, Play, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import CodeMirror from '@uiw/react-codemirror';
import { githubDark, githubLight } from '@uiw/codemirror-theme-github';
import { javascript } from '@codemirror/lang-javascript';
import { useTheme } from 'next-themes';

const experimentalPlugins = [
    {
        id: 'comic-writer',
        name: 'Générateur de Scénario de BD',
        description: "À partir d'une idée, génère une découpe en cases avec descriptions et dialogues.",
        placeholder: "Ex: Un détective cyborg enquête sur une affaire de trafic de souvenirs numériques dans un Tokyo futuriste."
    },
    {
        id: 'choreographer',
        name: 'Chorégraphe IA',
        description: "Décrit une séquence de danse basée sur un style musical et une émotion.",
        placeholder: "Ex: Une danse contemporaine pour une musique électronique lente, exprimant la mélancolie et l'espoir."
    }
];

const devStudioCode = `
import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Un exemple de flux simple que vous pourriez créer
// pour générer une critique de film.

const movieReviewSchema = z.object({
    title: z.string().describe("Le titre du film."),
    rating: z.number().min(1).max(5).describe("Une note sur 5."),
    review: z.string().describe("Une critique de 3 phrases.")
});

export const movieReviewFlow = ai.defineFlow(
    {
        name: 'movieReviewFlow',
        inputSchema: z.string(),
        outputSchema: movieReviewSchema,
    },
    async (movieTitle) => {
        const prompt = \`Donne une critique courte et percutante pour le film : \${movieTitle}\`;
        
        const { output } = await ai.generate({
            prompt,
            model: 'gemini-pro',
            output: {
                schema: movieReviewSchema,
            }
        });
        
        return output;
    }
);
`;


function SandboxTab() {
    const [activePlugin, setActivePlugin] = useState(experimentalPlugins[0]);
    const [prompt, setPrompt] = useState('');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleRun = async () => {
        if (!prompt) return;
        setIsLoading(true);
        setResult('');
        await new Promise(res => setTimeout(res, 1500));
        
        let mockResult = `Résultat simulé pour '${activePlugin.name}' :\n\n`;
        if (activePlugin.id === 'comic-writer') {
            mockResult += `Case 1: Gros plan sur le visage du détective, la pluie ruisselant sur ses implants chromés.\nDIALOGUE: "Encore une nuit à noyer des fantômes..."`;
        } else {
            mockResult += `SÉQUENCE 1: Le danseur commence au sol, mouvements lents et fluides, symbolisant le poids du passé. La musique monte doucement.`;
        }

        setResult(mockResult);
        setIsLoading(false);
        toast({ title: "Expérience terminée !", description: "Le plugin a retourné un résultat simulé." });
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-3">
                {experimentalPlugins.map(plugin => (
                    <button
                        key={plugin.id}
                        onClick={() => setActivePlugin(plugin)}
                        className={`w-full p-4 rounded-lg border-2 text-left transition-all ${activePlugin.id === plugin.id ? 'border-primary bg-primary/10' : 'border-border/50 hover:bg-muted/50'}`}
                    >
                        <p className="font-semibold">{plugin.name}</p>
                        <p className="text-xs text-muted-foreground">{plugin.description}</p>
                    </button>
                ))}
            </div>
            <div className="md:col-span-2">
                <Textarea
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    placeholder={activePlugin.placeholder}
                    rows={5}
                    className="bg-background/50 mb-4"
                />
                <Button onClick={handleRun} disabled={isLoading || !prompt} className="w-full">
                    <Play className="mr-2 h-4 w-4" /> {isLoading ? 'Exécution...' : 'Lancer l\'expérience'}
                </Button>

                {result && (
                    <div className="mt-6 p-4 rounded-lg bg-black/20 border border-border/50">
                        <h4 className="font-semibold mb-2">Résultat :</h4>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

function DevStudioTab() {
    const { theme } = useTheme();
    const { toast } = useToast();

    return (
        <div className="space-y-6">
            <p className="text-muted-foreground text-center">
                Ici, vous pouvez écrire, tester et déployer vos propres flux Genkit. Modifiez le code ci-dessous et utilisez les boutons pour simuler le processus de développement.
            </p>
            <div className="h-96 rounded-lg overflow-hidden border border-border bg-background/50">
                 <CodeMirror
                    value={devStudioCode}
                    height="100%"
                    extensions={[javascript({ jsx: true, typescript: true })]}
                    theme={theme === 'dark' ? githubDark : githubLight}
                    className="h-full"
                />
            </div>
             <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={() => toast({ title: "Test Lancé", description: "Le flux a été exécuté avec succès dans l'environnement local (simulation)." })}>
                    <Play className="mr-2 h-4 w-4" />
                    Tester le flux
                </Button>
                <Button onClick={() => toast({ title: "Déploiement Initié", description: "Votre nouveau flux est en cours de déploiement sur (X)forge (simulation)." })}>
                    <Code className="mr-2 h-4 w-4" />
                    Déployer sur (X)forge
                </Button>
            </div>
        </div>
    )
}


export default function XLabClient() {
  return (
      <Card className="glass-card w-full max-w-6xl mx-auto">
        <CardHeader>
            <CardTitle className="text-2xl">Le Laboratoire</CardTitle>
            <CardDescription>Testez nos fonctionnalités expérimentales et contribuez à l'avenir de (X)yzz.</CardDescription>
        </CardHeader>
        <CardContent>
             <Tabs defaultValue="sandbox" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="sandbox"><FlaskConical className="mr-2 h-4 w-4"/>Sandbox</TabsTrigger>
                    <TabsTrigger value="dev-studio"><Code className="mr-2 h-4 w-4"/>Developer Studio</TabsTrigger>
                </TabsList>
                <TabsContent value="sandbox" className="pt-6">
                    <SandboxTab />
                </TabsContent>
                <TabsContent value="dev-studio" className="pt-6">
                    <DevStudioTab />
                </TabsContent>
            </Tabs>
        </CardContent>
    </Card>
  );
}
