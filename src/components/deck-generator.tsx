
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Presentation, Sparkles, ArrowLeft, ArrowRight, NotebookText, Image as ImageIcon, Download, Loader, Save, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { GenerateDeckOutput, DeckSlide } from '@/ai/types';
import { LoadingState } from './loading-state';
import AiLoadingAnimation from './ui/ai-loading-animation';
import Image from 'next/image';
import { useNotifications } from '@/hooks/use-notifications';
import { Skeleton } from './ui/skeleton';
import { generateDeck, uploadDocument } from '../app/actions';


type SlideWithImage = DeckSlide & { imageUrl?: string; isLoadingImage: boolean };

function SubmitButton({ isLoading }: { isLoading: boolean }) {
  return (
    <Button type="submit" disabled={isLoading} size="lg" className="h-14">
      {isLoading ? (
        <LoadingState text="Création du Deck..." isCompact={true} />
      ) : (
        <>
          Générer la présentation
          <Sparkles className="ml-2 h-5 w-5" />
        </>
      )}
    </Button>
  );
}

function ResultsDisplay({ result, slidesWithImages, onReset }: { result: GenerateDeckOutput, slidesWithImages: SlideWithImage[], onReset: () => void }) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    const goToNext = () => setCurrentSlide(prev => (prev + 1) % slidesWithImages.length);
    const goToPrev = () => setCurrentSlide(prev => (prev - 1 + slidesWithImages.length) % slidesWithImages.length);

    const activeSlide = slidesWithImages[currentSlide];

    if (!activeSlide) {
        return (
            <div className="mt-6">
                <Card variant="glass" className="min-h-[400px] relative overflow-hidden">
                    <div className="absolute inset-0 z-0"><AiLoadingAnimation isLoading={true} /></div>
                    <div className="relative z-10 h-full flex items-center justify-center">
                        <LoadingState text="Préparation des images..." />
                    </div>
                </Card>
            </div>
        );
    }

    const formatDeckAsMarkdown = (deck: GenerateDeckOutput): string => {
        let markdown = `# ${deck.title}\n\n`;
        deck.slides.forEach((slide, index) => {
            markdown += `---\n\n`;
            markdown += `## Slide ${index + 1}: ${slide.title}\n\n`;
            markdown += `### Contenu\n`;
            slide.content.forEach(point => {
                markdown += `- ${point}\n`;
            });
            markdown += `\n### Notes pour l'orateur\n`;
            markdown += `${slide.speakerNotes}\n\n`;
        });
        return markdown;
    };

    const handleDownload = () => {
        const markdown = formatDeckAsMarkdown(result);
        const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `deck-${result.title.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_') || 'presentation'}.md`;
        document.body.appendChild(link);
        link.click();
        
        // Clean up the DOM and revoke the URL
        setTimeout(() => {
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }, 100);
    };

     const handleSaveToDrive = async () => {
        setIsSaving(true);
        try {
            const markdownContent = formatDeckAsMarkdown(result);
            const fileName = `decks/deck-${result.title.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_') || 'presentation'}.md`;
            const dataUri = `data:text/markdown;base64,${btoa(unescape(encodeURIComponent(markdownContent)))}`;
            
            await uploadDocument({ name: fileName, content: dataUri, mimeType: 'text/markdown' });
            toast({ title: 'Succès', description: `"${fileName}" a été enregistré sur (X)cloud.` });
        } catch (error: any) {
            toast({ variant: 'destructive', title: "Erreur d'enregistrement", description: error.message });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="w-full flex-1 flex flex-col items-center justify-center">
            <div className="w-full max-w-4xl space-y-4">
                <Card variant="glass" className="overflow-hidden">
                    <CardHeader className="flex-row items-center justify-between p-4 border-b border-white/10">
                        <CardTitle className="text-xl">{result.title}</CardTitle>
                        <div className="flex items-center gap-2">
                            <Button onClick={handleSaveToDrive} disabled={isSaving} variant="secondary" size="sm">
                                <Save className="mr-2 h-4 w-4" />
                                {isSaving ? 'Sauvegarde...' : 'Sur (X)cloud'}
                            </Button>
                            <Button onClick={handleDownload} variant="outline" size="sm">
                                <Download className="mr-2 h-4 w-4" />
                                Exporter (.md)
                            </Button>
                             <Button onClick={onReset} variant="outline" size="sm">
                                <RefreshCcw className="mr-2 h-4 w-4" />
                                Nouveau
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4">
                        <div className="aspect-[16/9] bg-black/20 rounded-lg flex relative p-8 text-white overflow-hidden">
                            {activeSlide.isLoadingImage && <Skeleton className="absolute inset-0" />}
                            {activeSlide.imageUrl && (
                                <Image
                                    src={activeSlide.imageUrl}
                                    alt={`Illustration pour ${activeSlide.title}`}
                                    fill
                                    className="object-cover opacity-30"
                                    data-ai-hint="presentation background"
                                />
                            )}
                            <div className="relative z-10 w-full flex flex-col justify-center">
                                <h3 className="text-3xl md:text-4xl font-bold tracking-tight">{activeSlide.title}</h3>
                                <ul className="mt-6 space-y-3 list-disc pl-8 text-lg md:text-xl">
                                    {activeSlide.content.map((point, i) => <li key={i}>{point}</li>)}
                                </ul>
                            </div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                            <Button variant="outline" onClick={goToPrev}><ArrowLeft className="mr-2" />Précédent</Button>
                            <span className="text-sm text-muted-foreground">Diapositive {currentSlide + 1} / {slidesWithImages.length}</span>
                            <Button variant="outline" onClick={goToNext}>Suivant<ArrowRight className="ml-2" /></Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}


export default function DeckGenerator({ initialResult, prompt: promptProp }: { initialResult?: GenerateDeckOutput, prompt?: string }) {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<GenerateDeckOutput | null>(initialResult || null);
    const [prompt, setPrompt] = useState(promptProp || '');

    const [slidesWithImages, setSlidesWithImages] = useState<SlideWithImage[]>([]);
    const { toast } = useToast();
    const { addNotification } = useNotifications();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt) return;

        setIsLoading(true);
        setResult(null);

        try {
            const deckData = await generateDeck({ prompt });
            setResult(deckData);
            
            const resultId = `deck-result-${Date.now()}`;
            addNotification({
                icon: Presentation,
                title: 'Présentation générée !',
                description: `Votre présentation sur "${deckData.title}" est prête.`,
                onClick: () => {
                    localStorage.setItem(resultId, JSON.stringify({ result: deckData, prompt }));
                    router.push(`/deck?resultId=${resultId}`);
                }
            });

            const initialSlides = deckData.slides.map(s => ({ ...s, isLoadingImage: true }));
            setSlidesWithImages(initialSlides);

            initialSlides.forEach(async (slide, index) => {
                try {
                    const imgResponse = await fetch('/api/content-generator', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ contentType: 'image', prompt: slide.imagePrompt })
                    });
                    const imageResult = await imgResponse.json();

                    if (imageResult.type === 'image' && imageResult.data) {
                        setSlidesWithImages(prev => {
                            const newSlides = [...prev];
                            if (newSlides[index]) {
                                newSlides[index] = { ...newSlides[index], imageUrl: imageResult.data as string, isLoadingImage: false };
                            }
                            return newSlides;
                        });
                    }
                } catch (imgError) {
                    console.error(`Failed to generate image for slide ${index}:`, imgError);
                     setSlidesWithImages(prev => {
                        const newSlides = [...prev];
                        if (newSlides[index]) {
                            newSlides[index] = { ...newSlides[index], isLoadingImage: false };
                        }
                        return newSlides;
                    });
                }
            });

        } catch(error: any) {
            toast({
                variant: 'destructive',
                title: 'Erreur (X)deck',
                description: error.message,
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        if (initialResult) {
            setResult(initialResult);
        }
    }, [initialResult]);

    const handleReset = () => {
        setResult(null);
        setPrompt('');
    };

    return (
        <div className="h-full w-full flex flex-col items-center justify-between gap-8">
            <div className="w-full flex-1 flex items-center justify-center">
                 {isLoading ? (
                    <div className="w-full max-w-4xl">
                        <Card variant="glass" className="min-h-[400px] relative overflow-hidden">
                            <div className="absolute inset-0 z-0"><AiLoadingAnimation isLoading={true} /></div>
                            <div className="relative z-10 h-full flex items-center justify-center">
                                <LoadingState text="(X)deck prépare vos diapositives..." />
                            </div>
                        </Card>
                    </div>
                ) : result ? (
                    <ResultsDisplay result={result} slidesWithImages={slidesWithImages} onReset={handleReset} />
                ) : (
                    <div className="text-center">
                        <Presentation className="mx-auto h-16 w-16 text-muted-foreground/30" />
                        <p className="mt-4 text-lg text-muted-foreground">Votre présentation apparaîtra ici.</p>
                    </div>
                )}
            </div>
            
            <form onSubmit={handleSubmit} className="w-full max-w-2xl sticky bottom-8">
                <div className="relative">
                    <Textarea
                        name="prompt"
                        placeholder="Sujet de votre présentation..."
                        rows={1}
                        required
                        className="w-full h-14 pl-6 pr-16 text-base rounded-full glass-card shadow-lg"
                        minLength={10}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isLoading}
                    />
                    <div className="absolute top-1/2 right-2 -translate-y-1/2">
                        <SubmitButton isLoading={isLoading} />
                    </div>
                </div>
            </form>
        </div>
    );
}
