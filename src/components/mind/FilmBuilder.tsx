
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PanelLeft, PanelRight, Sparkles, Bot, Film, Scissors, Upload, AudioLines, Type, Video, ArrowRight, Rewind, Play, FastForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { OriaCopilot } from './OriaCopilot';
import { runWorkflowWeb } from '@/lib/clone/runWorkflow.web';
import type { Workflow } from '@/lib/clone/workflows/types';
import { Dialog } from '@/components/ui/dialog';

const mockClips = [
    { id: 'clip1', name: 'Plan_Drone_Foret.mp4', duration: 15, thumbnail: '/images/mind/clip1.webp', hint: 'forest drone shot' },
    { id: 'clip2', name: 'Interview_Sujet_A.mp4', duration: 120, thumbnail: '/images/mind/clip2.webp', hint: 'person interview' },
    { id: 'clip3', name: 'Plan_Macro_Fleur.mp4', duration: 8, thumbnail: '/images/mind/clip3.webp', hint: 'flower macro' },
    { id: 'clip4', name: 'Ambiance_Urbaine_Nuit.mp4', duration: 30, thumbnail: '/images/mind/clip4.webp', hint: 'city night' },
];

const mockTimeline = [
    { id: 't-clip1', clipId: 'clip1', start: 0, end: 5, track: 0 },
    { id: 't-clip2', clipId: 'clip2', start: 5, end: 12, track: 0 },
    { id: 't-clip3', clipId: 'clip3', start: 8, end: 11, track: 1 },
];

const mockProjectData = {
    title: "Documentaire : L'Avenir Silencieux",
    logline: "Un voyage à la découverte des zones les plus silencieuses de la planète et de ceux qui luttent pour les préserver.",
    scenes: [
        { title: "Introduction", description: "Plans larges de paysages spectaculaires et silencieux." },
        { title: "Interview Expert", description: "Entretien avec un acousticien sur la pollution sonore." },
        { title: "Le Point de Non-Retour", description: "Images d'archives montrant l'augmentation du bruit urbain." },
        { title: "Conclusion Pleine d'Espoir", description: "Retour aux paysages initiaux, avec une lueur d'espoir." },
    ]
}

function BuilderView({ onSwitchToCopilot }: { onSwitchToCopilot: () => void }) {
    const [isSidebarVisible, setIsSidebarVisible] = useState(true);

    return (
        <div className="w-full h-full flex items-stretch">
            {/* Sidebar (Media Pool) */}
             <motion.div
                animate={{ width: isSidebarVisible ? 300 : 0, opacity: isSidebarVisible ? 1 : 0, padding: isSidebarVisible ? '0.5rem' : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="h-full bg-background/30 dark:bg-black/30 border-r border-white/10 flex flex-col space-y-2 overflow-hidden"
            >
                <div className="p-2 space-y-2">
                    <Label>Ressources du Projet</Label>
                    <div className="grid grid-cols-2 gap-2">
                        {mockClips.map(clip => (
                            <Card key={clip.id} className="glass-card p-1 text-xs">
                                <div className="aspect-video bg-black/20 rounded-sm relative overflow-hidden">
                                    <img src={clip.thumbnail} alt={clip.name} className="w-full h-full object-cover" />
                                    <div className="absolute bottom-1 right-1 bg-black/50 text-white px-1 py-0.5 rounded text-[10px]">{clip.duration}s</div>
                                </div>
                                <p className="truncate mt-1 px-1">{clip.name}</p>
                            </Card>
                        ))}
                    </div>
                     <Button variant="outline" className="w-full mt-2"><Upload className="mr-2 h-4 w-4"/> Importer Média</Button>
                </div>
                 <div className="p-2 space-y-2 mt-auto">
                    <Separator />
                    <Label>Passerelle Bureau</Label>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white" onClick={onSwitchToCopilot}>
                       <Sparkles className="mr-2 h-4 w-4" /> Passer sur Premiere Pro
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">Lance Premiere Pro et active le mode copilote.</p>
                </div>
            </motion.div>
            
            <div className="flex-1 grid grid-rows-[2fr,1fr] min-w-0">
                {/* Top Panels (Preview & Inspector) */}
                <div className="row-span-1 grid grid-cols-3 min-h-0">
                     <div className="col-span-2 flex flex-col p-2">
                         <div className="flex-shrink-0 flex items-center gap-2 mb-2">
                            <Button variant="ghost" size="icon" onClick={() => setIsSidebarVisible(!isSidebarVisible)}>
                                {isSidebarVisible ? <PanelLeft className="h-5 w-5" /> : <PanelRight className="h-5 w-5" />}
                            </Button>
                            <h3 className="font-semibold">{mockProjectData.title}</h3>
                         </div>
                         <div className="flex-1 bg-black/50 rounded-lg flex items-center justify-center relative">
                             <img src="/images/mind/clip1.webp" alt="Preview" className="max-w-full max-h-full object-contain" />
                            <div className="absolute bottom-4 left-4 right-4 p-2 rounded-xl bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center gap-2">
                                <Button variant="ghost" size="icon"><Rewind className="h-5 w-5"/></Button>
                                <Button variant="ghost" size="icon" className="w-12 h-12"><Play className="h-8 w-8"/></Button>
                                <Button variant="ghost" size="icon"><FastForward className="h-5 w-5"/></Button>
                            </div>
                         </div>
                     </div>
                     <div className="col-span-1 p-2 border-l border-white/10 flex flex-col">
                         <h3 className="font-semibold mb-4 text-center">Inspecteur</h3>
                         <div className="glass-card p-4 flex-1 text-sm space-y-4">
                            <p className="font-semibold">Plan_Drone_Foret.mp4</p>
                            <div><Label>Durée</Label><p>5.0s</p></div>
                            <div><Label>Position</Label><p>00:00:00:00</p></div>
                         </div>
                     </div>
                </div>
                {/* Timeline */}
                 <div className="row-span-1 border-t border-white/10 p-2 flex flex-col">
                     <div className="flex-shrink-0 flex items-center justify-between mb-2">
                        <h3 className="font-semibold">Timeline</h3>
                        <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon"><Scissors className="h-4 w-4"/></Button>
                            <Button variant="ghost" size="icon"><Type className="h-4 w-4"/></Button>
                            <Button variant="ghost" size="icon"><AudioLines className="h-4 w-4"/></Button>
                        </div>
                     </div>
                    <div className="flex-1 bg-black/20 rounded-lg p-2 overflow-x-auto relative">
                        {/* Track 1 */}
                        <div className="h-16 relative mb-1">
                            {mockTimeline.filter(c => c.track === 0).map(clip => (
                                <div key={clip.id} className="absolute h-full bg-blue-500/50 rounded-md border-l-2 border-blue-300 p-1 flex items-start" style={{ left: `${clip.start * 20}px`, width: `${(clip.end - clip.start) * 20}px`}}>
                                    <p className="text-xs text-white truncate">{mockClips.find(c=>c.id === clip.clipId)?.name}</p>
                                </div>
                            ))}
                        </div>
                        {/* Track 2 */}
                        <div className="h-16 relative">
                             {mockTimeline.filter(c => c.track === 1).map(clip => (
                                <div key={clip.id} className="absolute h-full bg-green-500/50 rounded-md border-l-2 border-green-300 p-1 flex items-start" style={{ left: `${clip.start * 20}px`, width: `${(clip.end - clip.start) * 20}px`}}>
                                     <p className="text-xs text-white truncate">{mockClips.find(c=>c.id === clip.clipId)?.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function FilmBuilder({ onBack }: { onBack: () => void }) {
    const [isCopilotOpen, setIsCopilotOpen] = useState(false);
    const { toast } = useToast();

    const handleSwitchToCopilot = () => {
        const premiereWorkflow: Workflow = {
            id: 'wf_launch_premiere',
            name: 'Lancer Premiere Pro pour le montage',
            apps: ['premiere'],
            triggers: [],
            steps: [
                { type: 'launchApp', app: 'premiere' },
                { type: 'notify', message: 'Premiere Pro a été lancé. Mind est maintenant en mode copilote.' }
            ]
        };

        runWorkflowWeb(premiereWorkflow, {}, (event) => {
            if (event.stage === 'info' && event.label) {
                toast({
                    title: 'Information',
                    description: event.label,
                });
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
                  projectContext={mockProjectData}
                  softwareName="Premiere Pro"
              />
          </Dialog>
      </div>
    );
}
