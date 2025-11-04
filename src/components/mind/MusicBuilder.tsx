
'use client';

import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PanelLeft, PanelRight, Sparkles, Bot, Music, Disc, Type, Play, Plus, Trash2, GitBranch, Save, Download, SlidersHorizontal, AudioLines, Repeat, GripVertical,Scissors, Rewind, FastForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { generateSound } from '@/app/actions';
import { OriaCopilot } from './OriaCopilot';
import { runWorkflowWeb } from '@/lib/clone/runWorkflow.web';
import type { Workflow } from '@/lib/clone/workflows/types';
import { Dialog } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from '../ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

type AudioAsset = {
    id: string;
    name: string;
    dataUri: string;
    description: string;
};

type TimelineClip = {
    id: string;
    assetId: string;
    start: number; // in seconds
    duration: number;
    track: 'Bass' | 'Drums' | 'Synth' | 'Vox';
};

const trackConfig = {
    'Bass': { color: 'bg-blue-500', icon: Music },
    'Drums': { color: 'bg-red-500', icon: Disc },
    'Synth': { color: 'bg-purple-500', icon: Sparkles },
    'Vox': { color: 'bg-teal-500', icon: AudioLines },
};

function AIGeneratorPanel({ onAssetGenerated, isLoading, setIsLoading }: { onAssetGenerated: (asset: AudioAsset) => void, isLoading: boolean, setIsLoading: (loading: boolean) => void }) {
    const [prompt, setPrompt] = useState('');
    const { toast } = useToast();

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        try {
            const result = await generateSound({ prompt });
            const newAsset: AudioAsset = {
                id: `asset-${Date.now()}`,
                name: prompt.length > 20 ? `${prompt.substring(0, 20)}...` : prompt,
                dataUri: result.audioDataUri,
                description: result.description,
            };
            onAssetGenerated(newAsset);
            toast({ title: "Son généré !", description: `Le son pour "${prompt}" a été ajouté à votre bibliothèque.` });
            setPrompt('');
        } catch (e: any) {
            toast({ variant: 'destructive', title: 'Erreur', description: e.message });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4 space-y-4">
            <Label htmlFor="sound-prompt">Décrivez un son à générer</Label>
            <Textarea
                id="sound-prompt"
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Ex: Ligne de basse funky à 120 BPM, Rythme de batterie Lo-fi..."
                rows={4}
                className="bg-white/5 dark:bg-black/20"
                disabled={isLoading}
            />
            <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
                {isLoading ? 'Génération...' : 'Générer le son'}
            </Button>
        </div>
    );
}

function AssetLibrary({ assets, onPlay, onAddToTimeline }: { assets: AudioAsset[], onPlay: (asset: AudioAsset) => void, onAddToTimeline: (asset: AudioAsset, track: TimelineClip['track']) => void }) {
    return (
        <div className="flex-1 space-y-2 overflow-y-auto no-scrollbar p-4">
            {assets.length === 0 && <p className="text-xs text-muted-foreground text-center p-4">Générez des sons pour commencer.</p>}
            {assets.map(asset => (
                <Card key={asset.id} className="glass-card bg-white/5 dark:bg-black/20 p-2">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onPlay(asset)}><Play className="h-4 w-4" /></Button>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate">{asset.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{asset.description}</p>
                        </div>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8"><Plus className="h-4 w-4" /></Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-40 p-1 glass-card">
                                {Object.keys(trackConfig).map(track => (
                                    <Button key={track} variant="ghost" size="sm" className="w-full justify-start" onClick={() => onAddToTimeline(asset, track as TimelineClip['track'])}>
                                        Ajouter à {track}
                                    </Button>
                                ))}
                            </PopoverContent>
                        </Popover>
                    </div>
                </Card>
            ))}
        </div>
    )
}

function Timeline({ clips, projectDuration }: { clips: TimelineClip[], projectDuration: number }) {
    const scale = 20; // pixels per second

    return (
        <div className="relative h-full" style={{ width: `${projectDuration * scale}px` }}>
            {Object.keys(trackConfig).map((trackKey, index) => {
                const trackName = trackKey as keyof typeof trackConfig;
                return (
                    <div key={trackName} className="h-16 relative border-t border-white/10" style={{ top: `${index * 4}rem` }}>
                        {clips.filter(c => c.track === trackName).map(clip => (
                            <div
                                key={clip.id}
                                className={cn("absolute h-14 top-1 rounded-md border-l-2 p-1 flex items-start", trackConfig[trackName].color)}
                                style={{
                                    left: `${clip.start * scale}px`,
                                    width: `${(clip.end - clip.start) * scale}px`,
                                    borderColor: `hsl(var(--primary))`
                                }}
                            >
                                <p className="text-xs text-white truncate">{clip.id}</p>
                            </div>
                        ))}
                    </div>
                );
            })}
        </div>
    );
}

function BuilderView() {
    const [isSidebarVisible, setIsSidebarVisible] = useState(true);
    const [isGeneratorLoading, setIsGeneratorLoading] = useState(false);
    const [assets, setAssets] = useState<AudioAsset[]>([]);
    const [timelineClips, setTimelineClips] = useState<TimelineClip[]>([]);
    const [activeTab, setActiveTab] = useState('generate');
    const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

    const onAssetGenerated = (newAsset: AudioAsset) => {
        setAssets(prev => [newAsset, ...prev]);
        setActiveTab('library');
    };

    const handlePlayAsset = (asset: AudioAsset) => {
        if (currentAudio) {
            currentAudio.pause();
            if (currentAudio.src === asset.dataUri) {
                setCurrentAudio(null);
                return;
            }
        }
        const newAudio = new Audio(asset.dataUri);
        setCurrentAudio(newAudio);
        newAudio.play();
        newAudio.onended = () => setCurrentAudio(null);
    };
    
    const handleAddToTimeline = (asset: AudioAsset, track: TimelineClip['track']) => {
        const lastClipEnd = timelineClips
            .filter(c => c.track === track)
            .reduce((maxEnd, clip) => Math.max(maxEnd, clip.start + clip.duration), 0);

        const newClip: TimelineClip = {
            id: `clip-${Date.now()}`,
            assetId: asset.id,
            start: lastClipEnd,
            duration: 8, // Fixed duration for demo
            track: track,
        };
        setTimelineClips(prev => [...prev, newClip]);
    };

    const projectDuration = Math.max(30, ...timelineClips.map(c => c.start + c.duration));
    
    return (
        <div className="w-full h-full flex items-stretch">
            {/* Sidebar */}
            <motion.div
                animate={{ width: isSidebarVisible ? 350 : 0, opacity: isSidebarVisible ? 1 : 0, padding: isSidebarVisible ? '0.5rem' : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="h-full bg-background/30 dark:bg-black/30 border-r border-white/10 flex flex-col space-y-2 overflow-hidden"
            >
                <div className="flex-shrink-0 flex flex-col p-2">
                    <h2 className="text-lg font-semibold px-2 mb-2">Studio Sonore</h2>
                    <Separator />
                </div>
                <div className="flex-1 flex flex-col px-2 min-h-0">
                    <Card className="glass-card w-full flex-1 flex flex-col p-0">
                        <CardHeader className="p-2">
                            <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
                                <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="generate">Générer</TabsTrigger>
                                    <TabsTrigger value="library">Bibliothèque</TabsTrigger>
                                </TabsList>
                                <TabsContent value="generate" className="mt-2 flex-1"><AIGeneratorPanel onAssetGenerated={onAssetGenerated} isLoading={isGeneratorLoading} setIsLoading={setIsGeneratorLoading} /></TabsContent>
                                <TabsContent value="library" className="mt-2 flex-1 min-h-0"><AssetLibrary assets={assets} onPlay={handlePlayAsset} onAddToTimeline={handleAddToTimeline} /></TabsContent>
                            </Tabs>
                        </CardHeader>
                    </Card>
                </div>
            </motion.div>
            
            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <div className="flex-shrink-0 h-14 border-b border-white/10 flex items-center px-4 justify-between">
                     <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setIsSidebarVisible(!isSidebarVisible)}>
                            {isSidebarVisible ? <PanelLeft className="h-5 w-5" /> : <PanelRight className="h-5 w-5" />}
                        </Button>
                        <Input defaultValue="Ma Composition" className="text-lg font-bold border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 h-auto p-1"/>
                     </div>
                     <div className="flex items-center gap-2">
                        <Button variant="ghost"><Rewind className="h-5 w-5"/></Button>
                        <Button variant="default" size="lg"><Play className="h-5 w-5"/></Button>
                        <Button variant="ghost"><FastForward className="h-5 w-5"/></Button>
                    </div>
                </div>
                {/* Timeline */}
                 <div className="flex-1 min-h-0 flex">
                    {/* Track Headers */}
                    <div className="w-32 border-r border-white/10 flex flex-col">
                        {Object.keys(trackConfig).map(trackKey => {
                             const trackName = trackKey as keyof typeof trackConfig;
                             const { icon: Icon } = trackConfig[trackName];
                             return (
                                <div key={trackName} className="h-16 border-b border-white/10 p-2 flex flex-col justify-center">
                                    <div className="flex items-center gap-2">
                                        <Icon className="h-4 w-4 text-muted-foreground"/>
                                        <p className="font-semibold text-sm">{trackName}</p>
                                    </div>
                                </div>
                             )
                        })}
                    </div>
                    {/* Timeline Grid */}
                     <div className="flex-1 overflow-auto">
                        <Timeline clips={timelineClips} projectDuration={projectDuration} />
                    </div>
                 </div>
            </div>
        </div>
    );
}

export default function MusicBuilder({ onBack }: { onBack: () => void }) {
    return (
        <div className="w-full h-full">
            <BuilderView />
        </div>
    );
}
