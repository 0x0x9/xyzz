
'use client';

import { useState, useEffect, useRef } from 'react';

interface UseVoiceProps {
    onResult?: (transcript: string) => void;
    onEnd?: () => void;
    onError?: (error: any) => void;
}

export function useVoice({ onResult, onEnd, onError }: UseVoiceProps) {
    const [isAvailable, setIsAvailable] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            setIsAvailable(true);
            const recognition = new SpeechRecognition();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'fr-FR';

            recognition.onresult = (event) => {
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    }
                }
                if (finalTranscript && onResult) {
                    onResult(finalTranscript);
                }
            };
            
            recognition.onend = () => {
                setIsListening(false);
                if (onEnd) onEnd();
            };

            recognition.onerror = (event) => {
                // AC: Mic grisé si Web Speech indisponible ; tooltip informatif.
                console.error('Speech recognition error', event.error);
                if (onError) onError(event.error);
                if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                    setIsAvailable(false);
                }
            };

            recognitionRef.current = recognition;
        }
    }, [onResult, onEnd, onError]);

    const start = () => {
        if (recognitionRef.current && !isListening) {
            try {
                recognitionRef.current.start();
                setIsListening(true);
            } catch (e) {
                console.error("Could not start recognition", e)
            }
        }
    };

    const stop = () => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        }
    };

    return { isAvailable, isListening, start, stop };
}
