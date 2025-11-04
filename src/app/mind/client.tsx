
'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Code2, Eye, Bot, PanelLeft, PanelRight, Send, File as FileIcon, ArrowLeft, AppWindow, Film, Gamepad2, Palette, Music, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import OriaAnimation from '@/components/ui/oria-animation';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useTheme } from 'next-themes';
import CodeMirror from '@uiw/react-codemirror';
import { githubDark, githubLight } from '@uiw/codemirror-theme-github';
import { EditorView } from '@codemirror/view';
import { getLanguageExtension } from '@/lib/language-map';
import { Separator } from '../ui/separator';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import AppBuilder from '@/components/mind/AppBuilder';
import GameBuilder from '@/components/mind/GameBuilder';
import ArtBuilder from '@/components/mind/ArtBuilder';
import FilmBuilder from '@/components/mind/FilmBuilder';
import StoryBuilder from '@/components/mind/StoryBuilder';
import MusicBuilder from '@/components/mind/MusicBuilder';
import Link from 'next/link';

const creativeUniverses = [
    { id: 'app', title: 'Application / Site', icon: AppWindow },
    { id: 'film', title: 'Film / Vidéo', icon: Film },
    { id: 'game', title: 'Jeu / Monde Interactif', icon: Gamepad2 },
    { id: 'art', title: 'Art / Design Visuel', icon: Palette },
    { id: 'music', title: 'Musique / Son', icon: Music },
    { id: 'story', title: 'Histoire / Scénario', icon: BookOpen },
];

function CreativeUniverseSelector({ onSelect }: { onSelect: (id: string, title: string) => void }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-4xl mx-auto"
        >
            <h2 className="text-3xl font-bold text-center mb-10 text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]">
                Qu'aimeriez-vous créer aujourd'hui ?
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {creativeUniverses.map((universe, index) => (
                    <motion.button
                        key={universe.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.05 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelect(universe.id, universe.title)}
                        className="glass-card p-6 flex flex-col items-center justify-center text-center text-white/90 hover:bg-white/20 hover:border-white/40 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <universe.icon className="w-10 h-10 mb-4 text-primary" />
                        <span className="font-semibold">{universe.title}</span>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}

function BuilderView({ selectedUniverse, onBack }: { selectedUniverse: { id: string, title: string } | null, onBack: () => void }) {
    if (!selectedUniverse) return null;

    const renderBuilderContent = () => {
        switch (selectedUniverse.id) {
            case 'app':
                return <AppBuilder />;
            case 'game':
                return <GameBuilder onBack={onBack} />;
            case 'art':
                return <ArtBuilder />;
            case 'film':
                return <FilmBuilder onBack={onBack} />;
            case 'story':
                return <StoryBuilder onBack={onBack} />;
            case 'music':
                return <MusicBuilder onBack={onBack} />;
            default:
                return (
                     <div className="w-full h-full flex flex-col items-center justify-center text-center">
                        <h1 className="text-4xl font-bold text-white mb-4">Builder - {selectedUniverse.title}</h1>
                        <p className="text-lg text-white/70">Espace de travail en construction.</p>
                    </div>
                );
        }
    };

    return (
        <motion.div
            key="builder-view"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full h-full"
        >
             {renderBuilderContent()}
        </motion.div>
    )
}

export default function MindClient() {
    const [view, setView] = useState<'welcome' | 'selectUniverse' | 'builder'>('welcome');
    const [selectedUniverse, setSelectedUniverse] = useState<{id: string, title: string} | null>(null);

    const handleSelectUniverse = (id: string, title: string) => {
        setSelectedUniverse({ id, title });
        setView('builder');
    };
    
    const backToSelection = () => {
        setSelectedUniverse(null);
        setView('selectUniverse');
    }

    const backToWelcome = () => {
        setSelectedUniverse(null);
        setView('welcome');
    }

    return (
        <div className="relative h-screen w-full overflow-hidden text-white flex items-center justify-center">
            <div className="absolute inset-0 z-0">
                <OriaAnimation className="w-full h-full" />
                <div className="absolute inset-0 bg-background/80 backdrop-blur-2xl"></div>
            </div>

            <AnimatePresence>
                 {(view !== 'welcome') && (
                     <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-6 left-6 z-20"
                    >
                        <Button variant="ghost" onClick={view === 'builder' ? backToSelection : backToWelcome} className="text-white/80 hover:text-white hover:bg-white/10">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
            
            {view === 'welcome' && (
                 <Link href="/" className="absolute top-6 left-6 z-20">
                    <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour à l'accueil
                    </Button>
                </Link>
            )}

            <div className="relative z-10 flex flex-col items-center justify-center text-center p-8 w-full h-full">
                <AnimatePresence mode="wait">
                    {view === 'welcome' && (
                        <motion.div
                            key="welcome-view"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="flex flex-col items-center cursor-pointer"
                            onClick={() => setView('selectUniverse')}
                        >
                            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}>
                                <OriaAnimation className="w-48 h-48 md:w-64 md:h-64" />
                            </motion.div>
                            <h1 className="mt-8 text-4xl md:text-6xl font-bold tracking-tight [text-shadow:0_2px_15px_rgba(0,0,0,0.4)]">
                                Mind Studio
                            </h1>
                            <p className="mt-4 max-w-xl text-lg md:text-xl text-white/80 [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]">
                                Votre espace de création unifié. <br /> Cliquez pour commencer.
                            </p>
                        </motion.div>
                    )}

                    {view === 'selectUniverse' && (
                        <motion.div
                            key="selector-view"
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="w-full"
                        >
                            <CreativeUniverseSelector onSelect={handleSelectUniverse} />
                        </motion.div>
                    )}

                    {view === 'builder' && (
                        <BuilderView selectedUniverse={selectedUniverse} onBack={backToSelection} />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
