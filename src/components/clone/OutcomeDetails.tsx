'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useOverlay } from '@/hooks/useOverlay';
import { useIntent } from '@/hooks/useIntent';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import { Settings, X, GitBranch, Play, BookText, ThumbsUp, ThumbsDown, Mic, Send, Loader2, Check, RefreshCcw, MoreVertical, Edit, Download, Share2, Trash2 } from 'lucide-react';
import { useAutoLayout } from '@/hooks/useAutoLayout';
import { cn } from '@/lib/utils';
import { useWorkflows } from '@/stores/workflows';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription } from '../ui/alert-dialog';
import { usePersona } from '@/stores/persona';
import type { Intent, Context, Outcome, ProgressEvent } from '@/lib/clone/types';
import { getActiveContext } from '@/lib/context';
import { useClipboard } from '@/hooks/useClipboard';
import { useVoice } from '@/hooks/useVoice';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { platformWeb } from '@/lib/platform/web';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '../ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '../ui/switch';
import { Textarea } from '../ui/textarea';
import type { Workflow as WorkflowType } from '@/lib/clone/workflows/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '@/hooks/use-toast';
import { SoftwarePicker } from './SoftwarePicker';

// ====================================================================================
// START INLINED COMPONENTS
// ====================================================================================

// --- Autopilot.tsx ---
const Autopilot = () => {
  return (
    <div className="flex items-center gap-2 text-xs font-medium text-white/70">
      {/* Contenu de l'Autopilot si nécessaire, sinon laissé vide */}
    </div>
  );
};

// --- OriaSiriOrbPro.tsx ---
type OrbState = 'idle' | 'listening' | 'suggesting' | 'working';
const OriaSiriOrbPro = ({ size = 48, state = 'idle', progress = 0 }: { size?: number, state?: OrbState, progress?: number }) => {
  return (
    <div className={cn('relative select-none')} style={{ width: size, height: size }} aria-label={`Oria - état : ${state}`}>
      <div className="oria-orb">
        <div className="blob one"></div>
        <div className="blob two"></div>
        <div className="blob three"></div>
      </div>
      <AnimatePresence>
        {state === 'working' && (
           <motion.svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 36 36"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ strokeDasharray: "0, 100" }}
              animate={{ strokeDasharray: `${progress * 100}, 100` }}
              transition={{ duration: 0.5, ease: "linear" }}
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
};


// --- SuggestionsLane.tsx ---
const ALL_LENSES = [
    {
        id: 'lens-review-code',
        label: 'Revue de code',
        description: 'Analyse le code dans le presse-papiers.',
        icon: BookText,
        intent: { type: 'custom', input: { text: "Fais une revue du code que j'ai copié." } },
        score: (context: Context) => {
            const hasCode = context.clipboardText && (context.clipboardText.includes('{') || context.clipboardText.includes('('));
            return context.software === 'vscode' && hasCode ? 0.9 : 0;
        }
    },
    {
        id: 'lens-generate-pr',
        label: 'Spec → Pull Request',
        description: 'Crée une PR à partir de la spec dans le presse-papiers.',
        icon: GitBranch,
        intent: { type: 'custom', input: { text: "Crée une Pull Request à partir de la spécification dans le presse-papiers." } },
        score: (context: Context) => context.software === 'vscode' && context.clipboardText ? 0.8 : 0,
    },
    {
        id: 'lens-transcribe-video',
        label: 'Transcrire la vidéo',
        description: 'Génère les sous-titres de la séquence active.',
        icon: Film,
        intent: { type: 'transcribe', input: {} },
        score: (context: Context) => context.software === 'premiere' ? 0.9 : 0,
    },
    {
        id: 'lens-summarize-task',
        label: 'Résumer la tâche',
        description: 'Crée un résumé de la tâche en cours.',
        icon: Wand2,
        intent: { type: 'custom', input: { text: 'Résume la tâche suivante' } },
        score: (context: Context) => context.task ? 0.85 : 0,
    },
];

const SuggestionsLane = ({ onLensClick }: { onLensClick: (intent: Intent) => void; }) => {
    const { tone, currentSoftware, currentTask } = usePersona();
    const { clipboardText } = useClipboard();
    
    const suggestedLenses = useMemo(() => {
        const context: Context = {
            ...getActiveContext(),
            clipboardText,
            persona: { tone },
            software: currentSoftware,
            task: currentTask,
        };
        
        return ALL_LENSES
            .map(lens => ({ ...lens, relevance: lens.score(context) }))
            .filter(lens => lens.relevance > 0.5) 
            .sort((a, b) => b.relevance - a.relevance)
            .slice(0, 4); 
    }, [currentSoftware, currentTask, clipboardText, tone]);

    const handleLensClick = (intent: Omit<Intent, 'context'>) => {
        const fullContext: Context = {
            ...getActiveContext(),
            clipboardText,
            persona: { tone },
            software: currentSoftware,
            task: currentTask,
        };
        onLensClick({ ...intent, context: fullContext });
    }
    
    return (
       <div className="basis-56 flex-shrink-0 md:border-r md:border-white/10 md:pr-4 md:mr-4 overflow-y-auto no-scrollbar">
            <h4 className="text-xs font-semibold text-muted-foreground px-2 mb-2">Suggestions</h4>
            <div className="flex flex-col gap-2">
                <AnimatePresence>
                    {suggestedLenses.map((lens, index) => (
                        <motion.button
                            key={lens.id}
                            onClick={() => handleLensClick(lens.intent)}
                            className="w-full text-left p-3 rounded-xl bg-black/20 hover:bg-black/30 border border-white/10"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2, delay: index * 0.05 }}
                        >
                            <div className="flex items-start gap-3">
                                <div className="p-1.5 bg-white/10 rounded-lg border border-white/20 mt-0.5">
                                <lens.icon className="h-4 w-4 text-primary" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-sm">{lens.label}</p>
                                    <p className="text-xs text-muted-foreground leading-tight">{lens.description}</p>
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

// --- ContextChips.tsx ---
const ContextChips = () => {
  const { currentSoftware } = usePersona();
  const [host, setHost] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
        const getFriendlyHost = (hostname: string) => {
            if (!hostname) return '';
            if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) return 'localhost';
            if (hostname.split('.').length > 3) return hostname.split('.').slice(-3).join('.');
            return hostname;
        }
        setHost(getFriendlyHost(window.location.hostname));
    }
  }, []);

  const chips = [
    currentSoftware && { id: 'software', icon: AppWindow, label: 'App', value: currentSoftware },
    host && { id: 'host', icon: Globe, label: 'Site', value: host }
  ].filter((c): c is { id: string; icon: React.ElementType; label: string; value: string; } => Boolean(c));

  if (chips.length === 0) return <div className="h-8" />;

  return (
    <div className="absolute top-0 flex gap-2 justify-center mt-2">
        <AnimatePresence>
            {chips.map((chip, index) => (
                <motion.div
                    key={chip.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: index * 0.1 }}
                >
                    <Badge variant="glass" className="flex items-center gap-1.5">
                        <chip.icon className="h-3 w-3" />
                        <span className="font-medium">{chip.value}</span>
                    </Badge>
                </motion.div>
            ))}
        </AnimatePresence>
    </div>
  );
};

// --- CommandBar.tsx ---
const CommandBar = ({ onIntent, isWorking }: { onIntent: (intent: Intent) => void; isWorking: boolean; }) => {
    const [inputValue, setInputValue] = useState('');
    const { isAvailable, isListening, start, stop } = useVoice({ onResult: (transcript) => setInputValue(transcript) });
    const { tone, currentSoftware, currentTask } = usePersona();

    const handleSubmit = () => {
        if (!inputValue.trim()) return;
        const activeContext: Context = { ...getActiveContext(), persona: { tone }, software: currentSoftware, task: currentTask };
        onIntent({ type: 'custom', input: { text: inputValue }, context: activeContext });
        setInputValue('');
    };

    return (
        <AnimatePresence>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }} className="w-full max-w-xl">
                <div className="relative">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                        placeholder="Je t'écoute."
                        className="w-full h-14 rounded-full bg-black/20 border border-white/20 px-6 pr-28 text-white placeholder:text-white/50 focus-ring"
                        disabled={isWorking}
                    />
                    <div className="absolute top-1/2 right-2 -translate-y-1/2 flex items-center gap-1">
                        <TooltipProvider><Tooltip>
                            <TooltipTrigger asChild>
                                <Button type="button" size="icon" onMouseDown={start} onMouseUp={stop} onTouchStart={start} onTouchEnd={stop} disabled={!isAvailable || isWorking} className={`rounded-full h-10 w-10 bg-transparent hover:bg-white/10 ${isListening ? 'text-red-500' : ''}`}>
                                    <Mic className="h-5 w-5" />
                                </Button>
                            </TooltipTrigger>
                            {!isAvailable && (<TooltipContent className="glass-card"><p>Reconnaissance vocale non disponible.</p></TooltipContent>)}
                        </Tooltip></TooltipProvider>
                         <Button type="button" size="icon" onClick={handleSubmit} className="rounded-full h-10 w-10 bg-primary hover:bg-primary/90" disabled={isWorking || !inputValue.trim()}>
                            <Send className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

// --- StepsRibbon.tsx ---
const StepsRibbon = ({ steps, state }: { steps: { label: string; pct?: number }[]; state: string; }) => {
    if (state !== 'working' || steps.length === 0) return <div className="h-8" />;
    return (
        <div className="flex items-center justify-center gap-2 mt-3 px-4 h-8">
            <AnimatePresence>
                {steps.map((step, index) => (
                    <motion.div key={step.label} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: index * 0.1 }} className={cn("relative px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 bg-black/20 text-white/80 border border-white/10")}>
                       <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>{step.label}</span>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

// --- OutcomeCard.tsx ---
const OutcomeCard = ({ out, onApply }: { out: Outcome; onApply: () => void; }) => {
  const { currentSoftware } = usePersona();
  const [isGuideOpen, setGuideOpen] = useState(false);

  const handleCopy = () => {
    const textToCopy = out.content || out.fileUrl || '';
    if (textToCopy) navigator.clipboard.writeText(textToCopy);
  };
  const getCta = () => {
    switch (currentSoftware) {
      case 'vscode': return { label: 'Ouvrir dans VS Code', onClick: () => platformWeb.openProtocol(`vscode://file/${out.fileUrl || ''}`) };
      case 'premiere': return { label: 'Télécharger SRT', onClick: () => { platformWeb.downloadText('transcript.srt', out.content || ''); setGuideOpen(true); }};
      default: return { label: 'Copier', onClick: handleCopy };
    }
  };
  const cta = getCta();

  return (
    <>
      <motion.div className="p-4 md:p-6 rounded-2xl w-full bg-black/10 border border-white/15" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
        <h3 className="text-lg font-semibold mb-2 text-white">{out.title ?? 'Résultat'}</h3>
        <div className="max-h-[50vh] md:max-h-60 overflow-y-auto text-white/80 text-sm no-scrollbar">
          {out.kind === 'text' && <div className="prose prose-sm max-w-none prose-invert whitespace-pre-wrap">{out.content}</div>}
          {out.kind === 'srt' && <div className="text-sm">Fichier prêt : <a className="underline" href={out.fileUrl} target="_blank" rel="noreferrer">{out.fileUrl}</a></div>}
          {out.kind === 'plan' && <div className="prose prose-sm max-w-none prose-invert whitespace-pre-wrap">{out.content}</div>}
          {out.kind === 'error' && <div className="text-red-400">{out.error}</div>}
        </div>
        <div className="mt-4 border-t border-white/10 pt-4 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
              <div className="text-xs text-white/60">Variations rapides :</div>
              <div className="flex gap-2">
                  <Button size="sm" variant="ghost" className="text-xs">Plus court</Button>
                  <Button size="sm" variant="ghost" className="text-xs">Plus direct</Button>
                  <Button size="sm" variant="ghost" className="text-xs">Plus narratif</Button>
              </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
              <Button onClick={cta.onClick} className="flex-1">{cta.label}</Button>
              <Button variant="secondary" onClick={onApply} className="flex-1 sm:flex-grow-0">Terminé</Button>
          </div>
        </div>
      </motion.div>
      <AnimatePresence>
        {isGuideOpen && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="glass-card fixed inset-x-0 bottom-4 mx-auto max-w-lg p-4 z-[60]" role="dialog" aria-modal="true">
            <h4 className="font-semibold mb-2">Guide d'Application</h4>
            <ol className="text-sm space-y-1 opacity-80 list-decimal pl-4">
              <li>Le fichier a été téléchargé.</li>
              <li>Ouvrez votre logiciel et importez le fichier pour l'utiliser.</li>
            </ol>
            <div className="mt-3 text-right"><button className="px-3 py-1 rounded bg-white/80 text-black/80 text-sm font-semibold" onClick={() => setGuideOpen(false)}>OK</button></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- HandoffBar.tsx ---
const HandoffBar = ({ outcome }: { outcome:any }) => {
  if (!outcome) return null;
  const meta = outcome.meta || {};
  const actions: {label:string; onClick:()=>void}[] = [];
  const downloadText = (name:string, text:string) => { const blob = new Blob([text], {type:'text/plain;charset=utf-8'}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); URL.revokeObjectURL(a.href); };
  if (meta?.deeplink === 'vscode' || meta?.app === 'vscode') actions.push({ label:'Ouvrir dans VS Code', onClick:()=> window.location.href='vscode://file' });
  if (meta?.download?.srt) actions.push({ label:'Télécharger SRT', onClick:()=> downloadText('transcript.srt', meta.download.srt) });
  if (meta?.download?.otio) actions.push({ label:'Télécharger OTIO', onClick:()=> downloadText('edit.otio', meta.download.otio) });
  if (!actions.length && outcome?.content) actions.push({ label:'Copier', onClick:()=> navigator.clipboard.writeText(outcome.content) });
  return (
    <div className="mt-3 flex gap-2 flex-wrap justify-center">
      {actions.map(a=> <Button key={a.label} onClick={a.onClick}>{a.label}</Button>)}
    </div>
  );
};

// --- FeedbackBar.tsx ---
const FeedbackBar = ({ outcome }:{ outcome:any }) => {
  if(!outcome) return null;
  return (
    <div className="mt-2 flex items-center justify-center gap-3 text-xs text-muted-foreground">
      <span>Ça te ressemble ?</span>
      <button className="chip" onClick={()=> {/* TODO: signal positif */}}><ThumbsUp className="h-3 w-3 mr-1"/>Oui</button>
      <button className="chip" onClick={()=> {/* TODO: signal négatif */}}><ThumbsDown className="h-3 w-3 mr-1"/>Pas vraiment</button>
    </div>
  );
};

// --- CodeReviewDialog.tsx ---
const CodeReviewDialog = ({ isOpen, onClose, onReviewComplete }: { isOpen: boolean; onClose: () => void; onReviewComplete: (review: string) => void; }) => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('typescript');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const languages = [{ id: 'typescript', name: 'TypeScript' }, { id: 'javascript', name: 'JavaScript' }, { id: 'python', name: 'Python' }];
  const handleSubmit = async () => {
    if (!code.trim() || !language) { toast({ variant: 'destructive', description: "Veuillez fournir le code et sélectionner un langage." }); return; }
    setIsLoading(true);
    try {
      // Directly calling the server action is not possible here. This would be an API call.
      // For now, we simulate a delay and a mock response.
      await new Promise(res => setTimeout(res, 1500));
      onReviewComplete(`Revue de code simulée pour votre code ${language}.`);
      onClose();
    } catch (error: any) { toast({ variant: 'destructive', title: 'Erreur', description: error.message }); } finally { setIsLoading(false); }
  };
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card"><DialogHeader><DialogTitle>Revue de Code IA</DialogTitle><DialogDescription>Collez votre code ci-dessous et sélectionnez le langage.</DialogDescription></DialogHeader>
        <div className="py-4 space-y-4"><div className="space-y-2"><Label htmlFor="code-language">Langage</Label><Select value={language} onValueChange={setLanguage}><SelectTrigger id="code-language"><SelectValue placeholder="Sélectionnez un langage" /></SelectTrigger><SelectContent>{languages.map(lang => (<SelectItem key={lang.id} value={lang.id}>{lang.name}</SelectItem>))}</SelectContent></Select></div><div className="space-y-2"><Label htmlFor="code-input">Code à analyser</Label><Textarea id="code-input" value={code} onChange={(e) => setCode(e.target.value)} placeholder="votre_fonction = () => ..." className="h-48 font-mono text-xs bg-background/50" /></div></div>
        <DialogFooter><Button variant="ghost" onClick={onClose}>Annuler</Button><Button onClick={handleSubmit} disabled={isLoading}>{isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Lancer l'analyse</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// --- OutcomeDetails.tsx ---
const OutcomeDetails = ({ out }: { out: Outcome | null }) => {
  if (!out || !out.meta) return null;
  return (
    <div className="space-y-4 basis-56 flex-shrink-0 md:border-l md:border-white/10 md:pl-4 md:ml-4 overflow-y-auto no-scrollbar">
      {out.meta.chapters && (<section><h4 className="text-sm font-semibold mb-2">Chapitres</h4><ul className="text-sm space-y-1 max-h-[32vh] overflow-auto pr-1">{out.meta.chapters.map((c: any, i: number) => (<li key={i} className="flex justify-between gap-2 opacity-80"><span>{c.title}</span><span className="tabular-nums">{c.timecode}</span></li>))}</ul></section>)}
      {out.meta.colors && (<section><h4 className="text-sm font-semibold mb-2">Palette</h4><div className="grid grid-cols-5 gap-2">{out.meta.colors.map((hex: string) => (<div key={hex} className="h-6 rounded" style={{ background: hex }} title={hex} />))}</div></section>)}
    </div>
  );
};

// --- SettingsPanel.tsx ---
const SettingsPanel = () => {
    const { tone, setTone, consents, setConsent } = usePersona();
    return (
        <Tabs defaultValue="persona" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="persona">Persona</TabsTrigger>
                <TabsTrigger value="consents">Consentements</TabsTrigger>
            </TabsList>
            <TabsContent value="persona" className="mt-4"><Card className="bg-transparent border-none shadow-none"><CardHeader><CardTitle className="flex items-center gap-2"><Bot className="h-5 w-5" /> Ton de Voix</CardTitle><CardDescription>Comment voulez-vous que votre clone communique ?</CardDescription></CardHeader><CardContent><RadioGroup value={tone} onValueChange={(value) => setTone(value as any)} className="grid grid-cols-3 gap-4"><div><RadioGroupItem value="pro" id="pro" className="peer sr-only" /><Label htmlFor="pro" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">Professionnel</Label></div><div><RadioGroupItem value="amical" id="amical" className="peer sr-only" /><Label htmlFor="amical" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">Amical</Label></div><div><RadioGroupItem value="incisif" id="incisif" className="peer sr-only" /><Label htmlFor="incisif" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">Incisif</Label></div></RadioGroup></CardContent></Card></TabsContent>
            <TabsContent value="consents" className="mt-4"><Card className="bg-transparent border-none shadow-none"><CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Consentements</CardTitle><CardDescription>Autorisez le clone à accéder à certaines informations pour un contexte plus riche.</CardDescription></CardHeader><CardContent className="space-y-4"><div className="flex items-center justify-between rounded-lg border p-4"><Label htmlFor="clipboard-consent">Lire le presse-papiers</Label><Switch id="clipboard-consent" checked={consents.clipboard} onCheckedChange={(checked) => setConsent('clipboard', checked)} /></div><div className="flex items-center justify-between rounded-lg border p-4"><Label htmlFor="extension-consent">Lire l'onglet actif (via extension)</Label><Switch id="extension-consent" checked={consents.extension} onCheckedChange={(checked) => setConsent('extension', checked)} /></div><div className="flex items-center justify-between rounded-lg border p-4"><Label htmlFor="ocr-consent">Analyser une zone de l'écran (OCR)</Label><Switch id="ocr-consent" checked={consents.ocr} onCheckedChange={(checked) => setConsent('ocr', checked)} /></div></CardContent></Card></TabsContent>
        </Tabs>
    );
};

// ====================================================================================
// END INLINED COMPONENTS
// ====================================================================================


export function OverlayRoot() {
  const { isOpen, open, close } = useOverlay();
  const { state, progress, steps, outcome, run, reset } = useIntent();
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isCodeReviewOpen, setIsCodeReviewOpen] = useState(false);
  const [codeReviewResult, setCodeReviewResult] = useState<string | null>(null);

  const [panelOverride, setPanelOverride] = useState<'compact' | 'assistant' | 'full' | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();
  const { list: workflowList } = useWorkflows();

  const layout = useAutoLayout(state, outcome as any, panelOverride);

  useEffect(() => { open(); }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  useEffect(() => {
    if (!isOpen) {
      reset();
      setPanelOverride(undefined);
      setIsCodeReviewOpen(false);
      setCodeReviewResult(null);
    }
  }, [isOpen, reset]);

  const orbState = state === 'working' ? 'working' : state === 'ready' ? 'suggesting' : 'idle';
  const pinnedWorkflows = workflowList.slice(0, 3);

  const PinnedWorkflows = () => (
    <div className="mt-4 md:mt-8 w-full max-w-lg">
      <h3 className="text-sm font-semibold text-center text-muted-foreground mb-3">Workflows rapides</h3>
      <div className="space-y-3">
        {pinnedWorkflows.map((wf: any) => (
          <button
            key={wf.id}
            className="w-full text-left p-3 rounded-lg bg-black/10 hover:bg-black/20 border border-white/10 flex items-center justify-between"
            onClick={() => run({ type: 'workflow', input: { id: wf.id }, context: {} } as any)}
          >
            <div className="flex items-center gap-3">
              <GitBranch className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold">{wf.name}</p>
                <p className="text-xs text-muted-foreground">{(wf.apps || []).join(', ')}</p>
              </div>
            </div>
            <Play className="h-5 w-5 text-muted-foreground" />
          </button>
        ))}
      </div>
    </div>
  );

  const OutcomeView = () => outcome ? (
    <>
      <OutcomeCard out={outcome} onApply={close} />
      <HandoffBar outcome={outcome} />
      <FeedbackBar outcome={outcome} />
    </>
  ) : null;

  const handleLensClick = (intent: any) => {
    if (intent?.input?.text?.toLowerCase?.().includes('revue de code')) {
      setIsCodeReviewOpen(true);
    } else {
      run(intent);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-gradient-radial from-white/10 via-white/5 to-black/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              onClick={close}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
              role="dialog"
              aria-modal="true"
            >
              <motion.div
                layout
                onClick={(e) => e.stopPropagation()}
                className={cn(
                  'glass-card w-full max-w-[1200px] mx-auto text-foreground overflow-hidden flex flex-col',
                  layout.sizeClass,
                  layout.heightClass
                )}
              >
                <header className="flex items-center justify-between p-2 md:p-4 flex-shrink-0">
                  <div className="flex items-center gap-3">
                    <OriaSiriOrbPro state={orbState} progress={progress} />
                  </div>
                  <div className="flex items-center gap-1 md:gap-2">
                    <Dialog open={isSettingsOpen} onOpenChange={setSettingsOpen}>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon"><Settings className="h-4 w-4" /></Button>
                      </DialogTrigger>
                      <DialogContent className="glass-card max-w-2xl text-foreground">
                        <SettingsPanel />
                      </DialogContent>
                    </Dialog>
                    <Button variant="ghost" size="icon" onClick={close}><X className="h-5 w-5" /></Button>
                  </div>
                </header>

                <main className="flex-1 min-h-0 flex flex-col md:flex-row justify-center items-start content-start gap-4 p-4 pt-0">
                  <SuggestionsLane onLensClick={handleLensClick} />
                  <div className="flex-1 flex flex-col h-full items-center relative min-w-[320px]">
                    <ContextChips />
                    <div className="w-full flex-1 flex flex-col items-center justify-center px-4 overflow-y-auto no-scrollbar">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={state}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="w-full flex flex-col items-center"
                        >
                          {(state === 'idle' && !outcome) && <PinnedWorkflows />}
                          <OutcomeView />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <div className="w-full flex flex-col items-center px-4 pt-2 md:pt-4">
                      <CommandBar onIntent={run} isWorking={state === 'working'} />
                      <StepsRibbon steps={steps} state={state} />
                    </div>
                  </div>
                  <OutcomeDetails out={outcome} />
                </main>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CodeReviewDialog
        isOpen={isCodeReviewOpen}
        onClose={() => setIsCodeReviewOpen(false)}
        onReviewComplete={(review: string) => setCodeReviewResult(review)}
      />

      <AlertDialog open={!!codeReviewResult} onOpenChange={(open) => !open && setCodeReviewResult(null)}>
        <AlertDialogContent className="glass-card max-w-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <BookText className="h-5 w-5 text-primary" />Revue de Code
            </AlertDialogTitle>
          </AlertDialogHeader>
          <div className="max-h-[60vh] overflow-y-auto pr-4 -mr-4 text-sm whitespace-pre-wrap">
            {codeReviewResult}
          </div>
          <AlertDialogFooter>
            <AlertDialogAction>Terminé</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}