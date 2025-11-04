
'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, FolderOpen, X, MessageSquare, CheckSquare, BookOpen, Link as LinkIcon, Folder, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useLocalState } from '@/hooks/use-local-state';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '../ui/tooltip';

type WindowType = 'chat' | 'brief' | 'tasks' | 'render';

type ProjectWindow = {
  id: string;
  type: WindowType;
  title: string;
  snapshot?: string;
  meta?: Record<string, any>;
  updatedAt: number;
};

type Project = {
  id: string;
  name: string;
  color?: string;
  windows: ProjectWindow[];
  createdAt: number;
  updatedAt: number;
};

const uid = () => (crypto?.randomUUID?.() ?? `id_${Date.now()}_${Math.random()}`);

export function ProjectDock({
  open,
  onOpenChange,
  onJump,
  currentAmbienceId,
}: {
  open: boolean;
  onOpenChange: (v:boolean)=>void;
  onJump: (target: 'chat'|'work'|'brief'|'tasks'|'ambience', payload?: any)=>void;
  currentAmbienceId?: string;
}) {
  const [projects, setProjects] = useLocalState<Project[]>("xinspire.projects", []);
  const [activeProject, setActiveProject] = useLocalState<string | null>("xinspire.activeProject", null);
  const [name, setName] = React.useState('');
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);

  const createProject = () => {
    const n = name.trim() || "Nouveau projet";
    const p: Project = { id: uid(), name: n, color: '#87CEFA', windows: [], createdAt: Date.now(), updatedAt: Date.now() };
    setProjects(ps=>[p, ...ps]);
    setActiveProject(p.id);
    setName('');
    setIsPopoverOpen(false);
  };
  
  const currentProject = projects.find(p => p.id === activeProject);

  return (
    <>
      <TooltipProvider>
        <motion.div 
            className="fixed left-4 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3"
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
        >
            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <button className="h-14 w-14 rounded-2xl border border-white/20 bg-foreground/10 backdrop-blur-xl shadow-lg flex items-center justify-center text-foreground font-medium text-lg transition-all hover:border-foreground/40 hover:scale-110">
                            {currentProject?.name.charAt(0) || <Folder className="w-6 h-6" />}
                            <ChevronDown className="w-4 h-4 absolute bottom-1 right-1 text-foreground/50"/>
                        </button>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="glass-card ml-2">
                        <p>Changer de projet</p>
                    </TooltipContent>
                </Tooltip>
              </PopoverTrigger>
              <PopoverContent side="right" className="w-64 p-2 glass-card ml-2" align="start">
                <div className="space-y-1">
                  {projects.map(p => (
                    <button key={p.id} onClick={() => { setActiveProject(p.id); setIsPopoverOpen(false); }} className={cn("w-full text-left rounded-md px-3 py-2 text-sm transition-colors", p.id === activeProject ? 'bg-white/20 text-white' : 'hover:bg-white/10 text-white/80')}>
                      {p.name}
                    </button>
                  ))}
                </div>
                <div className="h-px bg-white/15 my-2" />
                 <div className="p-2 space-y-2">
                    <Input
                        autoFocus
                        className="bg-white/10 border-white/20 rounded-md px-3 py-2 text-sm h-8 text-white placeholder:text-white/60"
                        placeholder="Nouveau projet..."
                        value={name}
                        onChange={e=>setName(e.target.value)}
                        onKeyDown={e=>e.key==='Enter' && createProject()}
                    />
                    <Button onClick={createProject} size="sm" variant="secondary" className="w-full">Créer</Button>
                </div>
              </PopoverContent>
            </Popover>

            <Tooltip>
                <TooltipTrigger asChild>
                     <button onClick={() => onJump('chat')} className="h-12 w-12 rounded-full border border-white/20 bg-foreground/10 backdrop-blur-xl shadow-lg flex items-center justify-center text-foreground/80 transition-all hover:border-foreground/40 hover:scale-110">
                        <MessageSquare className="w-6 h-6"/>
                    </button>
                </TooltipTrigger>
                 <TooltipContent side="right" className="glass-card ml-2">
                    <p>Discuter avec Oria</p>
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                 <TooltipTrigger asChild>
                     <button onClick={() => onJump('work')} className="h-12 w-12 rounded-full border border-white/20 bg-foreground/10 backdrop-blur-xl shadow-lg flex items-center justify-center text-foreground/80 transition-all hover:border-foreground/40 hover:scale-110">
                        <CheckSquare className="w-6 h-6"/>
                    </button>
                </TooltipTrigger>
                <TooltipContent side="right" className="glass-card ml-2">
                    <p>Ouvrir le panneau de travail</p>
                </TooltipContent>
            </Tooltip>
        </motion.div>
      </TooltipProvider>
    </>
  );
}

function DockLink({ children, icon, onClick }: { children: React.ReactNode; icon: React.ReactNode; onClick: ()=>void }) {
  return (
    <button
      onClick={onClick}
      className="text-xs rounded-full border border-white/20 bg-white/10 hover:bg-white/15 px-2 py-1 flex items-center gap-1.5 text-white"
    >
      {icon}{children}
    </button>
  );
}
