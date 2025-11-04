
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MessageSquare, Dribbble, Github, Twitter, LayoutGrid, List, Sparkles, X, ExternalLink, Zap } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { CollaborationPost } from '@/lib/collaborations-data';

// --- DATA TYPES ---
type Project = {
    id: number;
    title: string;
    image: string;
    source: 'local' | 'dribbble' | 'github';
    type: string;
    description: string;
    url?: string;
};

// --- MOCK DATA (Should be passed as props from server) ---
const sourceIcons: { [key: string]: React.ElementType } = {
  dribbble: Dribbble,
  github: Github,
  local: Sparkles,
};

// --- COMPONENTS ---

function ProfileHeader({ profile }: { profile: CollaborationPost }) {
    return (
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
                <div className="relative w-32 h-32 md:w-40 md:h-40">
                    <div className="absolute -inset-2 bg-primary/20 rounded-full blur-2xl animate-pulse" />
                    <Image
                        src={profile.avatar}
                        alt={profile.author}
                        width={160}
                        height={160}
                        className="relative rounded-full border-4 border-background/50 shadow-lg"
                        data-ai-hint={profile.imageHint}
                    />
                </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex-1 text-center md:text-left">
                <h1 className="text-3xl md:text-5xl font-bold">{profile.author}</h1>
                <p className="text-lg text-primary">{profile.title}</p>
                <p className="text-muted-foreground mt-2 max-w-xl">{profile.description}</p>
                <div className="mt-4 flex justify-center md:justify-start flex-wrap gap-2">
                    {profile.skills.slice(0, 5).map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                </div>
                <div className="mt-6 flex justify-center md:justify-start gap-3">
                    <Button asChild>
                        <Link href={`/collaborations?contact=${profile.author.toLowerCase().replace(/\s+/g, '_')}`}>
                            <MessageSquare className="mr-2 h-4 w-4" /> Collaborer
                        </Link>
                    </Button>
                </div>
            </motion.div>
        </div>
    );
}

function ProjectCard({ project, onClick }: { project: Project, onClick: () => void }) {
  const SourceIcon = sourceIcons[project.source] || Sparkles;
  return (
    <motion.button
      layout
      onClick={onClick}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl glass-card text-left"
      whileHover={{ y: -5, scale: 1.03 }}
    >
      <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint="creative project" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 p-4 text-white">
        <div className="flex items-center gap-2 mb-1">
            <SourceIcon className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">{project.type}</span>
        </div>
        <h3 className="font-bold">{project.title}</h3>
      </div>
    </motion.button>
  );
}

function ProjectDetailModal({ project, open, onOpenChange }: { project: Project | null; open: boolean; onOpenChange: (open: boolean) => void }) {
    if (!project) return null;
    
    const SourceIcon = sourceIcons[project.source] || Sparkles;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="glass-card max-w-3xl">
                <DialogHeader>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                            <SourceIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <DialogTitle className="text-2xl">{project.title}</DialogTitle>
                            <DialogDescription>{project.type}</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-black/20">
                        <Image src={project.image} alt={project.title} fill className="object-cover" data-ai-hint="creative project detail" />
                    </div>
                    <div className="space-y-4">
                        <p className="text-muted-foreground">{project.description}</p>
                        {project.source === 'local' ? (
                            <Button className="w-full" asChild>
                                <Link href="/xos">
                                    <Zap className="mr-2 h-4 w-4" /> Ouvrir dans (X)OS
                                </Link>
                            </Button>
                        ) : (
                            <Button className="w-full" asChild>
                                <a href={project.url} target="_blank" rel="noopener noreferrer">
                                    Voir sur {project.source.charAt(0).toUpperCase() + project.source.slice(1)}
                                    <ExternalLink className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default function PortfolioClient({ profile, projects }: { profile: CollaborationPost; projects: Project[] }) {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <div className="w-full max-w-7xl mx-auto space-y-12">
            <ProfileHeader profile={profile} />

            <Separator />

            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Portfolio</h2>
                    <div className="flex items-center gap-2 p-1 rounded-full border bg-background/50">
                        <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="icon" className="w-8 h-8" onClick={() => setViewMode('grid')}><LayoutGrid className="h-4 w-4" /></Button>
                        <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="icon" className="w-8 h-8" onClick={() => setViewMode('list')}><List className="h-4 w-4" /></Button>
                    </div>
                </div>
                <AnimatePresence>
                    <motion.div
                        key={viewMode}
                        initial={{ opacity: 0.8 }}
                        animate={{ opacity: 1 }}
                        className={cn(
                            "grid gap-6",
                            viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
                        )}
                    >
                        {projects.map((project, i) => (
                             <motion.div key={project.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                <ProjectCard project={project} onClick={() => setSelectedProject(project)} />
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
            
            <ProjectDetailModal project={selectedProject} open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)} />
        </div>
    );
}
