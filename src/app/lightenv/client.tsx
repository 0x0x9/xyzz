

'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sparkles, ArrowLeft, Palette, X, Music, Pause, MessageSquare, Command } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLightEnvWindowManager } from '@/hooks/use-lightenv-window-manager';
import { useAppLauncher } from '@/hooks/use-app-launcher';
import { useKey } from '@/hooks/use-key';
import { useSearchParams, useRouter } from 'next/navigation';

import { LightWindow } from '@/components/light-env/LightWindow';
import { CommandPalette } from '@/components/light-env/CommandPalette';
import { ApiConnectPanel } from '@/components/light-env/ApiConnectPanel';
import { OriaChatbot } from '@/components/light-env/OriaChatbot';
import { WorkTasks, WorkBrief } from '@/components/light-env/WorkWidgets';
import { MonetizePanel } from '@/components/light-env/MonetizePanel';
import { WorkTimer } from '@/components/light-env/WorkTimer';
import { ProjectDock } from '@/components/light-env/ProjectDock';
import XosThemeSelector from '@/components/xos/theme-selector';
import Image from 'next/image';
import { VideoBackground, AMBIENCES, type AmbienceId } from '@/components/light-env/VideoBackground';
import { ALL_LIGHT_APPS } from '@/lib/lightenv/apps';

function Pill({
  onClick, icon, children, className = "", ariaLabel,
}: {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  icon?: React.ReactNode; children?: React.ReactNode; className?: string; ariaLabel?: string;
}) {
  return (
    <button
      onClick={onClick} aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 bg-foreground/10 text-foreground",
        "backdrop-blur hover:border-foreground/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground/40",
        className
      )}
    >
      {icon}<span className="font-medium">{children}</span>
    </button>
  );
}


function Glass({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('rounded-2xl border border-white/20 bg-foreground/10 backdrop-blur-2xl shadow-[0_18px_70px_rgba(0,0,0,0.35)] text-foreground', className)}>
      {children}
    </div>
  );
}

export default function LightEnvClient() {
    const { 
        windows, openWindow, closeWindow, bringToFront, 
        toggleMinimize, updateWindowPosition, updateWindowSize,
        setWindows, isBooting,
    } = useLightEnvWindowManager();
    
    const { launchAppFromUrl } = useAppLauncher(openWindow);
    const searchParams = useSearchParams();
    const router = useRouter();
    const isInitialLoad = useRef(true);

    const [cmdOpen, setCmdOpen] = useState(false);
    
    const [hasInteracted, setHasInteracted] = useState(false);
    const [ambience, setAmbience] = useState<AmbienceId>("default");
    const [activeTab, setActiveTab] = useState<'ambience' | 'oria' | 'work'| 'market'>('ambience');
    const [panelOpen, setPanelOpen] = useState(false);
    const [ambPopoverOpen, setAmbPopoverOpen] = useState(false);
    const [activeTimer, setActiveTimer] = useState<number|null>(null);
    const [apiOpen, setApiOpen] = useState(false);
    const [dockOpen, setDockOpen] = useState(true); // default to true
    const [isMuted, setIsMuted] = useState(true);
    const [isFocusMode, setIsFocusMode] = useState(false);

    const runCommand = useCallback((command: string) => {
        if (command.startsWith('open_')) {
             const appId = command.replace('open_', '');
             const prompt = searchParams.get('prompt');
             if (prompt) {
                 openWindow(appId, { prompt });
             } else {
                 openWindow(appId);
             }
        }
        else if (command.startsWith('goto_')) router.push(command.replace('goto_', '/'));
        else if (command === 'api') setApiOpen(true);
        else if (command === 'dock') setDockOpen(true);
        else if (command === 'ambience') { setPanelOpen(true); setActiveTab('ambience'); }
        else if (command === 'oria') { setPanelOpen(true); setActiveTab('oria'); }
        else if (command === 'work') { setPanelOpen(true); setActiveTab('work'); }
        else if (command === 'mute') setIsMuted(m => !m);
        else if (command.startsWith('timer_')) setActiveTimer(parseInt(command.split('_')[1], 10));
        else if (command === 'focus') setIsFocusMode(v => !v);
    }, [openWindow, router, searchParams]);

    useKey("k", () => setCmdOpen(v=>!v));
    useKey("Escape", () => setIsFocusMode(false));

    const activeAmbienceData = AMBIENCES.find((a) => a.id === ambience) ?? AMBIENCES[0];
    
    const handleAmbienceChange = useCallback((newAmbienceId: AmbienceId) => {
        if (newAmbienceId === ambience) return;
        if (!hasInteracted) setHasInteracted(true);
        setAmbience(newAmbienceId);
        setAmbPopoverOpen(false);
    }, [ambience, hasInteracted]);
    
    const handleJump = useCallback((target: 'chat'|'work'|'brief'|'tasks'|'ambience', payload?: any)=>{
      setPanelOpen(true);
      if (target==='chat')   setActiveTab('oria');
      if (target==='tasks')  setActiveTab('work');
      if (target==='brief')  setActiveTab('work');
      if (target==='ambience') {
        setActiveTab('ambience');
      }
    }, []);

    useEffect(() => {
        if (isInitialLoad.current && !isBooting && hasInteracted) {
            isInitialLoad.current = false;
            
            const appToOpen = searchParams.get('open');
            const resultId = searchParams.get('resultId');
            const prompt = searchParams.get('prompt');
            
            if (appToOpen) {
                launchAppFromUrl(appToOpen, resultId, prompt);
                return;
            }

            try {
                const savedStateJSON = localStorage.getItem('lightEnvSession');
                if (savedStateJSON) {
                    const savedWindows = JSON.parse(savedStateJSON);
                    if (Array.isArray(savedWindows) && savedWindows.length > 0) {
                        setWindows(savedWindows);
                        return;
                    }
                }
            } catch (error) {
                console.error("Failed to load LightEnv session:", error);
                localStorage.removeItem('lightEnvSession');
            }
        }
    }, [isBooting, hasInteracted, searchParams, launchAppFromUrl, setWindows]);


    return (
      <div className="relative min-h-screen w-full text-foreground">
        <VideoBackground ambience={ambience} hasInteracted={hasInteracted} isPanelOpen={panelOpen} muted={isMuted} />
        
        <AnimatePresence>
          {!hasInteracted && (
            <motion.div
              className="fixed inset-0 z-20 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
               <motion.button
                  onClick={() => {
                    setHasInteracted(true);
                  }}
                  className="rounded-2xl border border-white/30 bg-white/10 px-6 py-3 backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-white/40 text-white"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.2)" }}
                  animate={{
                      scale: [1, 1.03, 1],
                      boxShadow: [
                      "0 0 10px rgba(255,255,255,0.1)",
                      "0 0 25px rgba(255,255,255,0.25)",
                      "0 0 10px rgba(255,255,255,0.1)"
                      ],
                  }}
                  transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                  }}
              >
                Activer l'expérience
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
            {windows.map(win => (
                <LightWindow
                    key={win.id}
                    instance={win}
                    onClose={() => closeWindow(win.id)}
                    onFocus={() => bringToFront(win.id)}
                    onMinimize={() => toggleMinimize(win.id)}
                    onDragStop={(e, d) => updateWindowPosition(win.id, { x: d.x, y: d.y })}
                    onResizeStop={(e, dir, ref, delta, pos) => updateWindowSize(win.id, {
                        width: ref.style.width,
                        height: ref.style.height,
                        ...pos,
                    })}
                >
                    {win.component}
                </LightWindow>
            ))}
        </AnimatePresence>
        
        <AnimatePresence>
            {!isFocusMode && (
                 <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                 >
                    <div className="fixed left-6 top-6 z-30">
                        <Popover open={ambPopoverOpen} onOpenChange={setAmbPopoverOpen}>
                            <PopoverTrigger asChild>
                            <button
                                type="button"
                                className="px-4 py-2 rounded-2xl border border-white/20 bg-foreground/10 backdrop-blur-xl shadow-lg cursor-pointer transition-all hover:border-foreground/40 text-foreground"
                                aria-haspopup="dialog"
                                aria-expanded={ambPopoverOpen}
                            >
                                <div className="text-xs uppercase tracking-wider text-foreground/70">Ambiance</div>
                                <div className="text-base font-semibold flex items-center gap-2">
                                <Sparkles className="h-4 w-4" /> {activeAmbienceData.label}
                                </div>
                            </button>
                            </PopoverTrigger>

                            <PopoverContent
                            align="start"
                            className="w-80 p-2 rounded-2xl border border-white/20 bg-black/20 backdrop-blur-xl shadow-xl"
                            >
                            <div className="grid grid-cols-2 gap-2">
                                {AMBIENCES.map((a) => (
                                <button
                                    key={a.id}
                                    onClick={() => handleAmbienceChange(a.id)}
                                    className={cn(
                                        "relative aspect-video overflow-hidden rounded-lg border-2 transition-all",
                                        a.id === ambience ? "border-primary" : "border-transparent hover:border-white/50"
                                    )}
                                >
                                    {a.previewImg ? (
                                        <Image src={a.previewImg} alt={a.label} fill className="object-cover" />
                                    ) : (
                                        <div className="w-full h-full bg-black/20 flex items-center justify-center text-white/50">{a.label}</div>
                                    )}
                                    <div className="absolute inset-0 bg-black/40" />
                                    <div className="absolute bottom-1 left-2 text-xs font-semibold text-white">{a.label}</div>
                                </button>
                                ))}
                            </div>
                            <button
                                onClick={() => setIsMuted(!isMuted)}
                                className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm mt-2 border border-white/20 bg-white/10 hover:bg-white/15 text-white"
                                >
                                {isMuted ? <Music className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                                {isMuted ? 'Activer le son' : 'Couper le son'}
                                </button>
                            </PopoverContent>
                        </Popover>
                    </div>

                    <ProjectDock
                        open={dockOpen}
                        onOpenChange={setDockOpen}
                        onJump={handleJump}
                        currentAmbienceId={ambience}
                    />

                    <div
                        onClick={() => setCmdOpen(true)}
                        className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 h-10 w-10 cursor-pointer rounded-full border border-foreground/20 bg-foreground/10 backdrop-blur hover:border-foreground/40 flex items-center justify-center text-foreground/70"
                        aria-label="Ouvrir la palette de commandes"
                    >
                        <Command className="h-5 w-5" />
                    </div>
                    
                    <Link href="/" passHref>
                    <Pill className="fixed bottom-4 right-4 z-[60]" icon={<ArrowLeft className="h-4 w-4" />} ariaLabel="Retour à l'accueil">Retour</Pill>
                    </Link>
                    
                    <XosThemeSelector />
                </motion.div>
            )}
        </AnimatePresence>
        
        <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} onRun={runCommand} apps={ALL_LIGHT_APPS} />
        
        <AnimatePresence>
        {panelOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
            >
              <div className="absolute inset-0 bg-black/20" onClick={() => setPanelOpen(false)} />
              <div className="absolute left-1/2 top-10 w-[92%] max-w-5xl -translate-x-1/2">
                <Glass className="p-4 md:p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 text-foreground/90">
                      <Sparkles className="h-5 w-5" />
                      <div className="text-lg font-semibold">Studio d'Inspiration</div>
                    </div>
                    <Pill onClick={() => setPanelOpen(false)} icon={<X className="h-4 w-4" />}>Fermer</Pill>
                  </div>
  
                  <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full mt-4">
                    <TabsList className="grid w-full grid-cols-4 bg-foreground/5 border border-foreground/10">
                      <TabsTrigger value="ambience" className="text-foreground/70 data-[state=active]:text-foreground data-[state=active]:bg-foreground/10"><Palette className="mr-2 h-4 w-4"/>Ambiance</TabsTrigger>
                      <TabsTrigger value="oria" className="text-foreground/70 data-[state=active]:text-foreground data-[state=active]:bg-foreground/10"><MessageSquare className="mr-2 h-4 w-4"/>Inspiration</TabsTrigger>
                      <TabsTrigger value="work" className="text-foreground/70 data-[state=active]:text-foreground data-[state=active]:bg-foreground/10">🛠 Travail</TabsTrigger>
                      <TabsTrigger value="market" className="text-foreground/70 data-[state=active]:text-foreground data-[state=active]:bg-foreground/10">💰 Monetize</TabsTrigger>
                    </TabsList>
                    <TabsContent value="ambience" className="mt-4">
                      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {AMBIENCES.map((a) => (
                          <button
                            key={a.id}
                            onClick={() => handleAmbienceChange(a.id)}
                            className={cn(
                                "relative aspect-video overflow-hidden rounded-xl border-2 px-3 py-3 text-left transition-all backdrop-blur",
                                a.id === ambience ? "border-primary" : "border-white/20 bg-white/5 hover:border-white/35"
                            )}
                          >
                             {a.previewImg ? (
                                <Image src={a.previewImg} alt={a.label} fill className="object-cover" />
                            ) : (
                                <div className="w-full h-full bg-black/20 flex items-center justify-center text-white/50">{a.label}</div>
                            )}
                            <div className="absolute inset-0 bg-black/40" />
                            <div className="relative z-10 text-white">
                                <div className="text-sm font-semibold">{a.label}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="oria" className="mt-4 min-h-[300px] md:h-[30rem] md:max-h-[70vh]">
                      <OriaChatbot />
                    </TabsContent>
                     <TabsContent value="work" className="mt-4">
                      <div className="grid gap-4 md:grid-cols-2">
                          <WorkTasks onStartTimer={(m)=>setActiveTimer(m)} />
                          <WorkBrief />
                      </div>
                      </TabsContent>
                      <TabsContent value="market" className="mt-4">
                          <MonetizePanel />
                      </TabsContent>
                  </Tabs>
                </Glass>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
         <WorkTimer minutes={activeTimer} onEnd={()=>setActiveTimer(null)} />
         <ApiConnectPanel open={apiOpen} onOpenChange={setApiOpen} />
      </div>
    );
}
