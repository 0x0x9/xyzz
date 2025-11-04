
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
import { OriaCopilot } from './OriaCopilot';
import { runWorkflowWeb } from '@/lib/clone/runWorkflow.web';
import type { Workflow } from '@/lib/clone/workflows/types';
import { Dialog } from '@/components/ui/dialog';

const makeTransparent = EditorView.theme({
    '&': {
      backgroundColor: 'transparent !important',
      height: '100%',
    },
    '.cm-scroller': {
      backgroundColor: 'transparent !important',
      overflow: 'auto',
    },
    '.cm-gutters': {
      backgroundColor: 'transparent !important',
      borderRight: '1px solid hsla(var(--border) / 0.1)',
    },
});

type ProjectFile = {
    name: string;
    language: string;
    content: string;
};

const initialFiles: ProjectFile[] = [
    { name: 'index.html', language: 'html', content: '<!-- Votre HTML ici -->\n<div class="container mx-auto p-4">\n  <h1 class="text-2xl font-bold">Bienvenue</h1>\n  <p>Décrivez votre application pour commencer.</p>\n</div>' },
    { name: 'style.css', language: 'css', content: '/* Votre CSS ici */\nbody {\n  background-color: #f0f2f5;\n}' },
    { name: 'script.js', language: 'javascript', content: '// Votre JavaScript ici\nconsole.log("App démarrée");' },
];

function DevModeView({ files, setFiles, onSwitchToCopilot }: { files: ProjectFile[], setFiles: (files: ProjectFile[]) => void, onSwitchToCopilot: () => void }) {
    const [activeFile, setActiveFile] = useState<string>('index.html');
    const { theme } = useTheme();
    const [isSidebarVisible, setIsSidebarVisible] = useState(true);
    const [isAiPanelVisible, setIsAiPanelVisible] = useState(false);
    const [aiPrompt, setAiPrompt] = useState('');
    const [aiLog, setAiLog] = useState<string[]>([]);
    const [isAiWorking, setIsAiWorking] = useState(false);

    const codeMirrorOptions = {
        theme: theme === 'dark' ? githubDark : githubLight,
        extensions: [makeTransparent, EditorView.lineWrapping],
    };

    const currentFile = files.find(f => f.name === activeFile);

    const handleCodeChange = (value: string) => {
        setFiles(files.map(f => f.name === activeFile ? { ...f, content: value } : f));
    };

    const srcDoc = useMemo(() => {
        const htmlFile = files.find(f => f.name.endsWith('.html'));
        const cssFile = files.find(f => f.name.endsWith('.css'));
        const jsFile = files.find(f => f.name.endsWith('.js'));

        if (!htmlFile) return '';

        return `
            <!DOCTYPE html>
            <html>
            <head>
                <script src="https://cdn.tailwindcss.com"></script>
                <style>${cssFile?.content || ''}</style>
            </head>
            <body>
                ${htmlFile.content}
                <script>${jsFile?.content || ''}</script>
            </body>
            </html>
        `;
    }, [files]);
    
    const handleAiRequest = async () => {
        if (!aiPrompt.trim()) return;
        setIsAiWorking(true);
        setAiLog(prev => [...prev, `> ${aiPrompt}`]);

        await new Promise(resolve => setTimeout(resolve, 1500));
        const response = `J'ai analysé votre demande. Pour "améliorer le bouton", voici un exemple de CSS que vous pouvez ajouter à votre fichier style.css :\n\n\`\`\`css\n.button {\n  background-color: hsl(var(--primary));\n  color: hsl(var(--primary-foreground));\n  padding: 10px 20px;\n  border-radius: 8px;\n  transition: background-color 0.3s ease;\n}\n\n.button:hover {\n  background-color: hsl(var(--primary) / 0.9);\n}\n\`\`\``;
        
        setAiLog(prev => [...prev, response]);
        setAiPrompt('');
        setIsAiWorking(false);
    };

    return (
        <div className="w-full h-full flex items-stretch">
            {/* File Explorer */}
            <motion.div
                animate={{ width: isSidebarVisible ? 256 : 0, opacity: isSidebarVisible ? 1 : 0, padding: isSidebarVisible ? '0.5rem' : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="h-full bg-background/30 dark:bg-black/30 border-r border-white/10 flex flex-col space-y-2 overflow-hidden"
            >
                <div className="p-2 space-y-2">
                    <h3 className="px-2 text-xs font-semibold uppercase text-muted-foreground">Fichiers</h3>
                    {files.map(file => (
                        <button 
                            key={file.name}
                            onClick={() => setActiveFile(file.name)}
                            className={cn(
                                "w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors flex items-center gap-2",
                                activeFile === file.name ? "bg-primary/20 text-primary-foreground font-semibold" : "hover:bg-muted/50"
                            )}
                        >
                            <FileIcon className="h-4 w-4 text-muted-foreground"/>
                            {file.name}
                        </button>
                    ))}
                </div>
                 <div className="p-2 space-y-2 mt-auto">
                    <Separator />
                    <Label>Passerelle Bureau</Label>
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" onClick={onSwitchToCopilot}>
                       <Sparkles className="mr-2 h-4 w-4" /> Passer sur VS Code
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">Lance VS Code et active le mode copilote.</p>
                </div>
            </motion.div>
            
             <div className="flex-1 grid grid-cols-1 md:grid-cols-2 min-w-0">
                {/* Code Editor */}
                <div className="flex flex-col min-w-0">
                    <div className="flex-shrink-0 h-14 border-b border-white/10 flex items-center px-4 justify-between">
                         <Button variant="ghost" size="icon" onClick={() => setIsSidebarVisible(!isSidebarVisible)}>
                            {isSidebarVisible ? <PanelLeft className="h-5 w-5" /> : <PanelRight className="h-5 w-5" />}
                        </Button>
                        <h3 className="font-semibold">{currentFile?.name}</h3>
                        <Button variant="ghost" size="icon" onClick={() => setIsAiPanelVisible(!isAiPanelVisible)} className={cn(isAiPanelVisible && 'bg-accent/20')}>
                           <Bot className="h-5 w-5"/>
                        </Button>
                    </div>
                    <main className="flex-1 min-h-0">
                         {currentFile && (
                            <CodeMirror 
                                value={currentFile.content}
                                onChange={handleCodeChange}
                                height="100%"
                                {...codeMirrorOptions}
                                extensions={[getLanguageExtension(currentFile.name), ...codeMirrorOptions.extensions]}
                            />
                        )}
                    </main>
                </div>
                {/* Preview & AI Panel */}
                <div className="flex flex-col border-l border-white/10">
                    <div className="flex-shrink-0 h-14 border-b border-white/10 flex items-center px-4">
                        <Eye className="h-5 w-5 mr-2 text-muted-foreground" />
                        <h3 className="font-semibold">Aperçu en direct</h3>
                    </div>
                    <main className="flex-1 grid grid-rows-1 min-h-0" style={{ gridTemplateRows: isAiPanelVisible ? '1fr 1fr' : '1fr 0fr' }}>
                        <div className="row-span-1 bg-white dark:bg-gray-800">
                             <iframe
                                srcDoc={srcDoc}
                                title="Live Preview"
                                className="w-full h-full border-0"
                                sandbox="allow-scripts"
                            />
                        </div>
                        <AnimatePresence>
                        {isAiPanelVisible && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                className="flex flex-col border-t border-white/10 bg-background/50 dark:bg-black/50"
                            >
                                <div className="flex-1 p-4 space-y-2 overflow-y-auto no-scrollbar">
                                    <h4 className="font-semibold text-sm">Copilote IA</h4>
                                    {aiLog.map((log, index) => (
                                        <div key={index} className={cn("text-xs whitespace-pre-wrap p-2 rounded-md", log.startsWith('>') ? 'text-muted-foreground' : 'bg-black/20')}>
                                            {log}
                                        </div>
                                    ))}
                                    {isAiWorking && <div className="text-xs text-muted-foreground">Oria réfléchit...</div>}
                                </div>
                                <div className="p-2 border-t border-white/10 flex items-center gap-2">
                                    <Input
                                        value={aiPrompt}
                                        onChange={(e) => setAiPrompt(e.target.value)}
                                        placeholder="Demander à l'IA..."
                                        className="bg-black/20 h-9"
                                        disabled={isAiWorking}
                                        onKeyDown={e => e.key === 'Enter' && handleAiRequest()}
                                    />
                                    <Button size="icon" className="h-9 w-9" onClick={handleAiRequest} disabled={isAiWorking}><Send className="h-4 w-4" /></Button>
                                </div>
                            </motion.div>
                        )}
                        </AnimatePresence>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default function AppBuilder() {
    const [viewMode, setViewMode] = useState<'prompt' | 'dev'>('prompt');
    const [isGenerating, setIsGenerating] = useState(false);
    const { toast } = useToast();
    const [prompt, setPrompt] = useState('');
    const [files, setFiles] = useState<ProjectFile[]>(initialFiles);
    const [isCopilotOpen, setIsCopilotOpen] = useState(false);

    const handleGenerate = async () => {
        setIsGenerating(true);
        try {
            const response = await fetch('/api/generateFrame', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, photoDataUri: undefined }),
            });
            if (!response.ok) {
                 const errorData = await response.json();
                 throw new Error(errorData.error || "La génération a échoué.");
            }
            const result = await response.json();

            setFiles([
                { name: 'index.html', language: 'html', content: result.htmlCode || '<!-- HTML généré -->' },
                { name: 'style.css', language: 'css', content: result.cssCode || '/* CSS généré */' },
                { name: 'script.js', language: 'javascript', content: result.jsCode || '// JavaScript généré' },
            ]);
            
            setViewMode('dev');
            toast({ title: "Application générée !", description: "Votre projet a été créé et chargé dans l'éditeur." });
        } catch (error: any) {
            toast({ variant: "destructive", title: "Erreur", description: error.message });
        } finally {
            setIsGenerating(false);
        }
    };
    
    const handleSwitchToCopilot = () => {
        const vscodeWorkflow: Workflow = {
            id: 'wf_launch_vscode',
            name: 'Lancer VS Code pour le développement',
            apps: ['vscode'],
            triggers: [],
            steps: [
                { type: 'launchApp', app: 'vscode' },
                { type: 'notify', message: 'VS Code a été lancé. Mind est maintenant en mode copilote.' }
            ]
        };

        runWorkflowWeb(vscodeWorkflow, {}, (event) => {
            if (event.stage === 'info' && event.label) {
                toast({ title: 'Information', description: event.label });
            }
        });
        
        setIsCopilotOpen(true);
    };

    return (
        <div className="w-full h-full flex items-center justify-center bg-transparent">
             <Card className="w-full h-full glass-card flex overflow-hidden p-0">
                <AnimatePresence mode="wait">
                    {viewMode === 'prompt' && (
                        <motion.div
                            key="prompt-view"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="w-full flex flex-col items-center justify-center p-8 space-y-6"
                        >
                            <div className="text-center">
                                <OriaAnimation className="w-32 h-32 mx-auto" />
                                <h1 className="text-4xl font-bold mt-4">App Builder</h1>
                                <p className="text-muted-foreground mt-2 max-w-lg mx-auto">Décrivez l'application ou le site web que vous souhaitez créer. L'IA s'occupe de générer la base du projet.</p>
                            </div>
                            <Textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Ex: Un site portfolio simple avec une grille d'images, une section 'à propos', et un formulaire de contact."
                                rows={4}
                                className="bg-white/5 dark:bg-black/20 max-w-2xl text-base"
                            />
                            <div className="flex items-center gap-4">
                                <Button onClick={handleGenerate} disabled={isGenerating || !prompt} size="lg">
                                    <Sparkles className="mr-2 h-5 w-5"/>
                                    {isGenerating ? 'Génération en cours...' : "Générer l'application"}
                                </Button>
                                <Button variant="outline" onClick={() => setViewMode('dev')}>
                                    <Code2 className="mr-2 h-5 w-5"/>
                                    Passer en mode Dev
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {viewMode === 'dev' && (
                        <motion.div
                            key="dev-view"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="w-full h-full"
                        >
                            <DevModeView files={files} setFiles={setFiles} onSwitchToCopilot={handleSwitchToCopilot} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </Card>
             <Dialog open={isCopilotOpen} onOpenChange={setIsCopilotOpen}>
                <OriaCopilot 
                    onClose={() => setIsCopilotOpen(false)}
                    projectContext={{ title: "Projet d'Application Web", logline: prompt }}
                    softwareName="VS Code"
                />
            </Dialog>
        </div>
    );
}
