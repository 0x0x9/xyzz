
'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PanelLeft, PanelRight, Bot, BookOpen, Users, Map, Send, Plus, Trash2, Wand2, ListMusic, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel } from '@/components/ui/alert-dialog';
import { copilotLyrics } from '@/ai/flows/copilot-lyrics';
import type { CopilotLyricsOutput } from '@/ai/types';
import { useLocalState } from '@/hooks/use-local-state';
import { OriaCopilot } from './OriaCopilot';
import { runWorkflowWeb } from '@/lib/clone/runWorkflow.web';
import type { Workflow } from '@/lib/clone/workflows/types';
import { Dialog } from '@/components/ui/dialog';


type Character = {
    id: string;
    name: string;
    description: string;
    motivation: string;
};

type PlotPoint = {
    id: string;
    text: string;
};

type ChatMessage = {
    id: string;
    sender: 'user' | 'ai';
    text: string;
};


function CharacterSheet() {
    const [characters, setCharacters] = useLocalState<Character[]>('storybuilder-characters', [
        { id: '1', name: 'Kaelen', description: 'Un détective cynique hanté par son passé.', motivation: 'Trouver la vérité, peu importe le prix.' }
    ]);

    const addCharacter = () => {
        const newChar: Character = { id: Date.now().toString(), name: 'Nouveau Personnage', description: '', motivation: '' };
        setCharacters(prev => [newChar, ...prev]);
    };
    
    const updateCharacter = (id: string, field: keyof Omit<Character, 'id'>, value: string) => {
        setCharacters(prev => prev.map(char => char.id === id ? { ...char, [field]: value } : char));
    };

    const deleteCharacter = (id: string) => {
        setCharacters(prev => prev.filter(char => char.id !== id));
    };

    return (
        <div className="space-y-4 text-sm">
             <Accordion type="multiple" defaultValue={['1']} className="w-full">
              {characters.map(char => (
                 <AccordionItem key={char.id} value={char.id} className="border-none mb-2">
                    <AccordionTrigger className="bg-white/10 dark:bg-black/20 rounded-md px-3 py-2 hover:no-underline">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">{char.name.charAt(0)}</div>
                        <span className="font-semibold truncate">{char.name}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2">
                       <div className="p-3 rounded-b-md border border-t-0 border-white/10 bg-black/10 space-y-3">
                         <div className="space-y-1">
                            <Label htmlFor={`char-name-${char.id}`}>Nom</Label>
                            <Input id={`char-name-${char.id}`} value={char.name} onChange={e => updateCharacter(char.id, 'name', e.target.value)} className="bg-white/5 dark:bg-black/20 h-8" />
                        </div>
                         <div className="space-y-1">
                            <Label htmlFor={`char-desc-${char.id}`}>Description</Label>
                            <Textarea id={`char-desc-${char.id}`} value={char.description} onChange={e => updateCharacter(char.id, 'description', e.target.value)} rows={3} className="bg-white/5 dark:bg-black/20" />
                        </div>
                         <div className="space-y-1">
                            <Label htmlFor={`char-moti-${char.id}`}>Motivation</Label>
                            <Input id={`char-moti-${char.id}`} value={char.motivation} onChange={e => updateCharacter(char.id, 'motivation', e.target.value)} className="bg-white/5 dark:bg-black/20 h-8" />
                        </div>
                        <Button variant="destructive_outline" size="sm" className="w-full mt-2" onClick={() => deleteCharacter(char.id)}><Trash2 className="mr-2 h-4 w-4"/>Supprimer</Button>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
              ))}
            </Accordion>
             <Button variant="outline" size="sm" className="w-full" onClick={addCharacter}><Plus className="mr-2 h-4 w-4"/> Ajouter un personnage</Button>
        </div>
    )
}

function PlotPoints() {
    const [points, setPoints] = useLocalState<PlotPoint[]>('storybuilder-plotpoints', [
        { id: '1', text: 'Introduction du conflit' }, { id: '2', text: 'Le héros refuse l\'appel' }, { id: '3', text: 'Point culminant' }
    ]);
    const [newPoint, setNewPoint] = useState('');

    const addPoint = () => {
        if (!newPoint.trim()) return;
        setPoints(prev => [...prev, { id: Date.now().toString(), text: newPoint.trim() }]);
        setNewPoint('');
    };

    const deletePoint = (id: string) => {
        setPoints(prev => prev.filter(p => p.id !== id));
    };

    return (
        <div className="space-y-2">
            {points.map((point) => (
                <div key={point.id} className="group p-2 rounded-md bg-white/5 dark:bg-black/20 text-sm flex items-center justify-between">
                    <span>{point.text}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={() => deletePoint(point.id)}><Trash2 className="h-3 w-3"/></Button>
                </div>
            ))}
             <div className="flex items-center gap-2 pt-2">
                 <Input value={newPoint} onChange={e => setNewPoint(e.target.value)} placeholder="Nouveau point..." className="h-8 bg-white/5 dark:bg-black/20" onKeyDown={e => e.key === 'Enter' && addPoint()} />
                 <Button size="icon" className="h-8 w-8" onClick={addPoint}><Plus className="h-4 w-4"/></Button>
            </div>
        </div>
    );
}

function AICopilot() {
    const [messages, setMessages] = useLocalState<ChatMessage[]>('storybuilder-chat', []);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;
        const userMessage: ChatMessage = { id: Date.now().toString(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsThinking(true);

        // Mock AI response
        await new Promise(res => setTimeout(res, 1500));
        const aiResponse: ChatMessage = {
            id: (Date.now() + 1).toString(),
            sender: 'ai',
            text: `Voici une suggestion pour "${input.substring(0, 20)}..." : Le protagoniste pourrait découvrir un indice inattendu dans un vieil enregistrement audio.`
        };
        setMessages(prev => [...prev, aiResponse]);
        setIsThinking(false);
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex-1 space-y-3 p-1 overflow-y-auto no-scrollbar">
                {messages.map((msg) => (
                    <div key={msg.id} className={cn("text-xs whitespace-pre-wrap p-2 rounded-md", msg.sender === 'user' ? 'text-muted-foreground' : 'bg-white/5 dark:bg-black/20')}>
                        <strong className="text-primary">{msg.sender === 'user' ? 'Vous' : 'Oria'}:</strong>
                        <p>{msg.text}</p>
                    </div>
                ))}
                {isThinking && <div className="text-xs text-muted-foreground animate-pulse">Oria réfléchit...</div>}
            </div>
            <div className="flex-shrink-0 pt-2 flex items-center gap-2">
                <Input value={input} onChange={e => setInput(e.target.value)} placeholder="Demander à l'IA..." className="bg-white/5 dark:bg-black/20 h-9" disabled={isThinking} onKeyDown={e => e.key === 'Enter' && handleSend()} />
                <Button size="icon" className="h-9 w-9" onClick={handleSend} disabled={isThinking}><Send className="h-4 w-4"/></Button>
            </div>
        </div>
    )
}

function SuggestionDialog({ open, title, suggestions, onSelect, onOpenChange }: { open: boolean, title: string, suggestions: string[], onSelect: (suggestion: string) => void, onOpenChange: (open: boolean) => void }) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="glass-card">
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>
                        Cliquez sur une suggestion pour l'insérer dans votre texte.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="max-h-[50vh] overflow-y-auto pr-4 -mr-4">
                    <div className="space-y-2 py-4">
                        {suggestions.map((suggestion, index) => (
                            <button
                                key={index}
                                onClick={() => onSelect(suggestion)}
                                className="w-full text-left p-3 rounded-md bg-background/50 hover:bg-primary/10 transition-colors"
                            >
                                <p className="text-sm text-foreground">{suggestion}</p>
                            </button>
                        ))}
                    </div>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>Fermer</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

function BuilderView({ onSwitchToCopilot }: { onSwitchToCopilot: () => void }) {
    const [isSidebarVisible, setIsSidebarVisible] = useState(true);
    const [activeTab, setActiveTab] = useState('characters');
    const [title, setTitle] = useLocalState('storybuilder-title', 'Le Dernier Oracle');
    const [content, setContent] = useLocalState('storybuilder-content', 'Il était une fois, dans un royaume oublié par le temps...');

    const [selection, setSelection] = useState<{ text: string; start: number; end: number} | null>(null);
    const [isCopilotLoading, setIsCopilotLoading] = useState(false);
    const [suggestionDialog, setSuggestionDialog] = useState<{ open: boolean, title: string, suggestions: string[] }>({ open: false, title: '', suggestions: [] });
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const { toast } = useToast();

    const handleMouseUp = () => {
        const textarea = textareaRef.current;
        if (textarea) {
            const { selectionStart, selectionEnd } = textarea;
            if (selectionStart !== selectionEnd) {
                const selectedText = textarea.value.substring(selectionStart, selectionEnd);
                setSelection({ text: selectedText, start: selectionStart, end: selectionEnd });
            } else {
                setSelection(null);
            }
        }
    };
    
    const handleCopilotRequest = async (action: 'ENHANCE' | 'RHYMES') => {
        if (!selection) {
            toast({ variant: "destructive", description: "Veuillez sélectionner du texte à modifier." });
            return;
        }
        
        setIsCopilotLoading(true);
        try {
            const result: CopilotLyricsOutput = await copilotLyrics({
                textToEdit: selection.text,
                fullText: content,
                mood: 'cinematic', // Mood can be dynamic in a future version
                action: action,
            });
            setSuggestionDialog({
                open: true,
                title: action === 'ENHANCE' ? "Suggestions d'amélioration" : 'Suggestions de rimes',
                suggestions: result.suggestions
            });
        } catch(e: any) {
            toast({ variant: 'destructive', title: 'Erreur du copilote', description: e.message });
        } finally {
            setIsCopilotLoading(false);
        }
    };

    const handleSuggestionSelect = (suggestion: string) => {
        if (!selection) return;
        const newContent = content.substring(0, selection.start) + suggestion + content.substring(selection.end);
        setContent(newContent);
        setSuggestionDialog({ open: false, title: '', suggestions: [] });
        setSelection(null);
    };

    return (
        <div className="w-full h-full flex items-stretch">
            <motion.div
                animate={{ width: isSidebarVisible ? 350 : 0, opacity: isSidebarVisible ? 1 : 0, padding: isSidebarVisible ? '0.5rem' : 0}}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="h-full bg-background/30 dark:bg-black/30 border-r border-white/10 flex flex-col space-y-2 overflow-hidden"
            >
                 <div className="flex-shrink-0 flex flex-col p-2">
                    <h2 className="text-lg font-semibold px-2 mb-2">Studio d'Écriture</h2>
                    <Separator />
                </div>
                <div className="flex-1 flex flex-col px-2 min-h-0">
                    <Card className="glass-card w-full flex-1 flex flex-col p-0">
                        <CardHeader className="p-2">
                            <div className="grid grid-cols-3 gap-1 bg-black/10 p-1 rounded-md">
                                <Button size="sm" variant={activeTab === 'characters' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('characters')} className="h-8"><Users className="h-4 w-4"/></Button>
                                <Button size="sm" variant={activeTab === 'plot' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('plot')} className="h-8"><Map className="h-4 w-4"/></Button>
                                <Button size="sm" variant={activeTab === 'ai' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('ai')} className="h-8"><Bot className="h-4 w-4"/></Button>
                            </div>
                        </CardHeader>
                        <CardContent className="p-2 pt-0 flex-1 min-h-0">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="h-full overflow-y-auto no-scrollbar"
                                >
                                    {activeTab === 'characters' && <CharacterSheet />}
                                    {activeTab === 'plot' && <PlotPoints />}
                                    {activeTab === 'ai' && <AICopilot />}
                                </motion.div>
                            </AnimatePresence>
                        </CardContent>
                    </Card>
                </div>
                 <div className="p-2 space-y-2 mt-auto">
                    <Separator />
                    <Label>Passerelle Bureau</Label>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" onClick={onSwitchToCopilot}>
                       <Sparkles className="mr-2 h-4 w-4" /> Passer sur Scrivener
                    </Button>
                </div>
            </motion.div>
            
             <main className="flex-1 flex flex-col min-w-0">
                <div className="flex-shrink-0 h-14 border-b border-white/10 flex items-center px-4 justify-between">
                    <div className="flex items-center gap-2">
                         <Button variant="ghost" size="icon" onClick={() => setIsSidebarVisible(!isSidebarVisible)}>
                            {isSidebarVisible ? <PanelLeft className="h-5 w-5" /> : <PanelRight className="h-5 w-5" />}
                        </Button>
                        <Input value={title} onChange={e => setTitle(e.target.value)} className="text-lg font-bold border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 h-auto p-1"/>
                    </div>
                </div>
                <div className="flex-1 min-h-0 relative">
                     {selection && (
                        <div className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur-md rounded-lg p-1 flex items-center gap-1 border border-border">
                            <Button variant="ghost" size="sm" onClick={() => handleCopilotRequest('ENHANCE')} disabled={isCopilotLoading} className="flex items-center gap-2"><Wand2 className="h-4 w-4" />Améliorer</Button>
                            <Button variant="ghost" size="sm" onClick={() => handleCopilotRequest('RHYMES')} disabled={isCopilotLoading} className="flex items-center gap-2"><ListMusic className="h-4 w-4" />Rimes</Button>
                        </div>
                     )}
                    <Textarea 
                        ref={textareaRef}
                        placeholder="Il était une fois, dans un royaume oublié par le temps..."
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        onMouseUp={handleMouseUp}
                        className="w-full h-full resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent text-lg p-8 font-serif leading-relaxed"
                    />
                </div>
            </main>
             <SuggestionDialog 
                open={suggestionDialog.open}
                title={suggestionDialog.title}
                suggestions={suggestionDialog.suggestions}
                onSelect={handleSuggestionSelect}
                onOpenChange={(open) => setSuggestionDialog(prev => ({ ...prev, open }))}
            />
        </div>
    )
}

export default function StoryBuilder({ onBack }: { onBack: () => void }) {
    const [isCopilotOpen, setIsCopilotOpen] = useState(false);
    const { toast } = useToast();

    const handleSwitchToCopilot = () => {
        const scrivenerWorkflow: Workflow = {
            id: 'wf_launch_scrivener',
            name: 'Lancer Scrivener pour l\'écriture',
            apps: ['other'],
            triggers: [],
            steps: [
                { type: 'notify', message: 'Lancement de Scrivener (simulation)...' },
                { type: 'notify', message: 'Mind passe en mode copilote pour vous assister.' }
            ]
        };

        runWorkflowWeb(scrivenerWorkflow, {}, (event) => {
            if (event.stage === 'info' && event.label) {
                toast({ title: 'Information', description: event.label });
            }
        });
        
        setIsCopilotOpen(true);
    };

    return (
        <div className="w-full h-full">
            <BuilderView onSwitchToCopilot={handleSwitchToCopilot} />
            <Dialog open={isCopilotOpen} onOpenChange={setIsCopilotOpen}>
                <OriaCopilot 
                    onClose={() => setIsCopilotOpen(false)}
                    projectContext={{ title: 'Mon Scénario', logline: 'Un voyage épique pour sauver le royaume.' }}
                    softwareName="Scrivener"
                />
            </Dialog>
        </div>
    );
}
