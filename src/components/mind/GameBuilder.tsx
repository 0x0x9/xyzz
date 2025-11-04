'use client';

import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { PanelLeft, PanelRight, Sparkles, Bot, Code2, Eye, Check, Gamepad2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import OriaAnimation from '@/components/ui/oria-animation';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stage } from '@react-three/drei'

function Model(props: any) {
    // Placeholder for a dynamically loaded model
    return (
      <mesh {...props}>
        <boxGeometry args={[1, 1.5, 1]} />
        <meshStandardMaterial color={'#888'} />
      </mesh>
    )
}

function BuilderSidebar({ isVisible, onToggle, onGenerate, isGenerating, prompt, setPrompt }: { 
    isVisible: boolean, 
    onToggle: () => void, 
    onGenerate: () => void, 
    isGenerating: boolean,
    prompt: string,
    setPrompt: (value: string) => void
}) {
    return (
        <motion.div
            animate={{ width: isVisible ? 350 : 0, opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-full bg-background/30 dark:bg-black/30 border-r border-white/10 flex flex-col p-4 space-y-6 overflow-hidden"
        >
            <div className="flex-shrink-0 flex flex-col items-center space-y-4">
                <OriaAnimation className="w-24 h-24" />
                <h2 className="text-xl font-bold">Game Builder</h2>
            </div>

            <div className="flex-grow space-y-4 overflow-y-auto no-scrollbar">
                <div className="space-y-2">
                    <Label>Décrivez votre scène ou idée de jeu</Label>
                    <Textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Ex: Une clairière paisible avec un ancien monolithe au centre..."
                        rows={5}
                        className="bg-white/5 dark:bg-black/20"
                    />
                </div>
                <Button onClick={onGenerate} disabled={isGenerating || !prompt} className="w-full">
                    {isGenerating ? 'Génération...' : 'Générer la Scène'}
                </Button>
            </div>
        </motion.div>
    );
}

export default function GameBuilder({ onBack }: { onBack: () => void }) {
    const [isSidebarVisible, setSidebarVisible] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [prompt, setPrompt] = useState('');
    const { toast } = useToast();

    const handleGenerate = () => {
        setIsGenerating(true);
        toast({ title: 'Génération de scène 3D...', description: 'Cette fonctionnalité est en cours de développement.' });
        setTimeout(() => setIsGenerating(false), 2000);
    };

    return (
        <div className="w-full h-full flex items-center justify-center bg-transparent">
            <Card className="w-full h-full glass-card flex overflow-hidden p-0">
                <BuilderSidebar
                    isVisible={isSidebarVisible}
                    onToggle={() => setSidebarVisible(!isSidebarVisible)}
                    onGenerate={handleGenerate}
                    isGenerating={isGenerating}
                    prompt={prompt}
                    setPrompt={setPrompt}
                />
                <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex-shrink-0 h-14 border-b border-white/10 flex items-center px-4 justify-between">
                        <Button variant="ghost" size="icon" onClick={() => setSidebarVisible(!isSidebarVisible)}>
                            {isSidebarVisible ? <PanelLeft className="h-5 w-5" /> : <PanelRight className="h-5 w-5" />}
                        </Button>
                        <h3 className="font-semibold">Prévisualisation 3D</h3>
                        {/* Placeholder for other controls */}
                        <div></div>
                    </div>
                    <main className="flex-1 min-h-0 bg-black/10">
                        <Canvas dpr={[1, 2]} shadows camera={{ fov: 45 }}>
                            <Suspense fallback={null}>
                                <Stage environment="city" intensity={0.6} castShadow={false}>
                                    <Model />
                                </Stage>
                            </Suspense>
                            <OrbitControls makeDefault autoRotate />
                        </Canvas>
                    </main>
                </div>
            </Card>
        </div>
    );
}
