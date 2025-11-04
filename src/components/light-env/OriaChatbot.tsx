
'use client';

import React, { useEffect, useMemo, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { OriaSiriOrbPro } from './OriaSiriOrbPro';

function useLocalState<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  useEffect(() => { try { const raw = localStorage.getItem(key); if (raw) setV(JSON.parse(raw)); } catch {} }, [key]);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, setV] as const;
}

const INSPIRATIONAL_QUOTES = [
  { quote: "La créativité, c'est l'intelligence qui s'amuse.", author: 'Albert Einstein' },
  { quote: "Le seul moyen de faire du bon travail est d'aimer ce que vous faites.", author: 'Steve Jobs' },
  { quote: 'La logique vous mènera d\'un point A à un point B. L\'imagination vous mènera partout.', author: 'Albert Einstein' },
];

const getInspirationalMessage = async (prompt: string) => {
    const response = await fetch('/api/generateInspiration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "L'IA n'a pas pu répondre.");
    }
    const result = await response.json();
    return result.inspiration;
}

export function OriaChatbot() {
    const [messages, setMessages] = useLocalState<{type: 'user' | 'ai', text: string}[]>("xinspire.messages", []);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => { setMounted(true); }, []);
    useEffect(() => { if (scrollAreaRef.current) scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight; }, [messages, isLoading]);

    const randomQuote = useMemo(() => INSPIRATIONAL_QUOTES[Math.floor(Math.random() * INSPIRATIONAL_QUOTES.length)], []);

    if (!mounted) return null;
  
    const handleSend = async () => {
      if (!input.trim()) return;
      const newMessages = [...messages, { type: 'user' as const, text: input }];
      setMessages(newMessages);
      setInput('');
      setIsLoading(true);
      try {
        const aiResponse = await getInspirationalMessage(input);
        setMessages(prev => [...prev, { type: 'ai' as const, text: aiResponse }]);
      } catch {
        setMessages(prev => [...prev, { type: 'ai' as const, text: "Désolé, je suis un peu à court d'inspiration pour le moment." }]);
      } finally {
        setIsLoading(false);
      }
    };
    
    const oriaState = isLoading ? "thinking" : (input ? "active" : "idle");
  
    return (
      <div className="flex flex-col h-full">
        <div className="p-4 flex flex-col items-center gap-2 transition-all duration-300">
            <OriaSiriOrbPro size={messages.length > 0 ? 64 : 96} />
            <AnimatePresence mode="wait">
                <motion.p
                    key={isLoading ? 'loading' : 'idle'}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                        "text-base text-white/80 min-h-[40px] text-center",
                        messages.length > 0 ? 'hidden' : 'block'
                    )}
                >
                     {isLoading
                      ? "Je façonne une piste pour toi…"
                      : messages.length === 0 
                      ? `"${randomQuote.quote}" - ${randomQuote.author}`
                      : "Je suis là. Décris-moi une ambiance, un besoin, un rythme."}
                </motion.p>
            </AnimatePresence>
        </div>

        <div ref={scrollAreaRef} className="flex-1 space-y-4 overflow-y-auto px-4 no-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={cn("flex", msg.type === 'user' ? "justify-end" : "justify-start")}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={cn("max-w-[90%] rounded-xl px-4 py-2", msg.type === 'user' ? "bg-primary/80 text-white" : "bg-white/15")}
              >
                {msg.text}
              </motion.div>
            </div>
          ))}
          {isLoading && (
              <div className="flex justify-start">
                  <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="max-w-[90%] rounded-xl px-4 py-3 bg-white/15 backdrop-blur-xl"
                  >
                     <div className="flex gap-1 items-center">
                         <span className="h-2 w-2 bg-white/50 rounded-full animate-bounce" style={{animationDelay: '0s'}}></span>
                         <span className="h-2 w-2 bg-white/50 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                         <span className="h-2 w-2 bg-white/50 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                     </div>
                  </motion.div>
              </div>
          )}
        </div>
  
        <div className="relative p-4">
             <div className={cn(
                "absolute inset-x-2 -top-2 h-12 bg-gradient-to-t from-transparent transition-all duration-500 pointer-events-none",
                isLoading
                    ? "to-primary/20 from-primary/5 blur-xl"
                    : "to-transparent from-transparent blur-none"
            )} />
            <Textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="Décrivez votre idée, le ressenti, la contrainte…"
                rows={1}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 flex-1 resize-none pr-12 text-base"
            />
             <Button 
                onClick={handleSend} disabled={isLoading} 
                className="absolute right-6 top-1/2 -translate-y-1/2" 
                size="icon" 
                variant="ghost"
            >
                <MessageSquare className="h-5 w-5" />
            </Button>
        </div>
      </div>
    );
}
