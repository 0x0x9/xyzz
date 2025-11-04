
'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Mic, Loader2, StopCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateVoice } from '@/app/actions';

export function TextToSpeechButton({ text }: { text: string }) {
    const [isLoading, setIsLoading] = useState(false);
    const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
    const { toast } = useToast();

    const handlePlay = async () => {
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
            setAudio(null);
            return;
        }

        setIsLoading(true);
        try {
            const result = await generateVoice({ text });
            const newAudio = new Audio(result.audioDataUri);
            setAudio(newAudio);
            newAudio.play();
            newAudio.onended = () => setAudio(null);
        } catch (error: any) {
            toast({
                variant: 'destructive',
                title: 'Erreur de synthèse vocale',
                description: error.message || 'Impossible de générer la voix.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handlePlay}
            className="flex-shrink-0 text-muted-foreground hover:text-foreground"
            aria-label={audio ? 'Arrêter la lecture' : 'Lire le texte'}
        >
            {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
            ) : audio ? (
                <StopCircle className="h-4 w-4 text-primary" />
            ) : (
                <Mic className="h-4 w-4" />
            )}
        </Button>
    );
}
