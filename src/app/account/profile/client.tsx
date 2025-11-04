
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Link as LinkIcon, Briefcase, Code, Palette, Music, Sparkles, Save, CreditCard, ChevronRight, Edit, Settings, Share2, PlusCircle, Dribbble, Github, Twitter, LayoutGrid, List, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/components/auth-component';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';


// --- MOCK DATA ---
const initialProfile = {
    name: 'John Doe',
    handle: '@johndoe_creative',
    avatar: 'https://picsum.photos/seed/avatar1/200',
    bio: "Motion designer & artiste 3D passionné par la science-fiction. J'explore la narration visuelle à travers des technologies émergentes. Toujours ouvert à de nouvelles collaborations créatives.",
    jobTitle: "Motion Designer & Artiste 3D",
    skills: ["After Effects", "Cinema 4D", "Redshift", "Design UI", "Blender", "Houdini"],
    socialLinks: {
        portfolio: "https://johndoe.design",
        dribbble: "https://dribbble.com/johndoe",
        github: "https://github.com/johndoe",
        twitter: "https://twitter.com/johndoe",
    },
    isPublic: true,
    isAvailable: true,
    oriaJob: "designer",
};

const mockProjects = [
    { id: 1, title: 'Projet Nébuleuse', image: 'https://picsum.photos/seed/project1/600/450', source: 'local', type: 'Motion Design' },
    { id: 2, title: 'Identité Visuelle - Nova', image: 'https://picsum.photos/seed/project2/600/450', source: 'dribbble', type: 'Branding' },
    { id: 3, title: 'AI Ray Tracer', image: 'https://picsum.photos/seed/project3/600/450', source: 'github', type: 'Développement' },
    { id: 4, title: 'Abstract Forms', image: 'https://picsum.photos/seed/project4/600/450', source: 'dribbble', type: '3D Art' },
    { id: 5, title: 'Concept Car "Aethel"', image: 'https://picsum.photos/seed/project5/600/450', source: 'local', type: 'Modélisation 3D' },
    { id: 6, title: 'Generative Sky', image: 'https://picsum.photos/seed/project6/600/450', source: 'github', type: 'Creative Coding' },
];

const sourceIcons: { [key: string]: React.ElementType } = {
  dribbble: Dribbble,
  github: Github,
  local: Sparkles,
};

// --- COMPONENTS ---

function ProfileHeader({ profile, onEdit }: { profile: typeof initialProfile, onEdit: () => void }) {
    const { user: authUser } = useAuth();
    return (
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
                <div className="relative w-32 h-32 md:w-40 md:h-40">
                    <div className="absolute -inset-2 bg-primary/20 rounded-full blur-2xl animate-pulse" />
                    <Image
                        src={authUser?.photoURL || profile.avatar}
                        alt={profile.name}
                        width={160}
                        height={160}
                        className="relative rounded-full border-4 border-background/50 shadow-lg"
                    />
                </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex-1 text-center md:text-left">
                <h1 className="text-3xl md:text-5xl font-bold">{authUser?.displayName || profile.name}</h1>
                <p className="text-lg text-primary">{profile.jobTitle}</p>
                <p className="text-muted-foreground mt-2 max-w-xl">{profile.bio}</p>
                <div className="mt-4 flex justify-center md:justify-start flex-wrap gap-2">
                    {profile.skills.slice(0, 5).map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                </div>
                <div className="mt-6 flex justify-center md:justify-start gap-3">
                    <Button asChild>
                        <Link href={`/collaborations?contact=${profile.handle}`}>
                            <MessageSquare className="mr-2 h-4 w-4" /> Collaborer
                        </Link>
                    </Button>
                    <Button variant="outline" onClick={onEdit}>
                        <Edit className="mr-2 h-4 w-4" /> Modifier le profil
                    </Button>
                </div>
            </motion.div>
        </div>
    );
}

function ProjectCard({ project }: { project: typeof mockProjects[0] }) {
  const SourceIcon = sourceIcons[project.source] || Sparkles;
  return (
    <motion.div
      layout
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl glass-card"
      whileHover={{ y: -5, scale: 1.03 }}
    >
      <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-0 left-0 p-4 text-white">
        <div className="flex items-center gap-2 mb-1">
            <SourceIcon className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">{project.type}</span>
        </div>
        <h3 className="font-bold">{project.title}</h3>
      </div>
    </motion.div>
  );
}

function EditProfileSheet({ open, onOpenChange, profile, setProfile }: { open: boolean, onOpenChange: (open: boolean) => void, profile: typeof initialProfile, setProfile: (p: typeof initialProfile) => void }) {
    const { toast } = useToast();

    const handleSave = () => {
        // In a real app, this would be a server action
        console.log("Saving profile:", profile);
        toast({
            title: "Profil sauvegardé !",
            description: "Vos informations publiques ont été mises à jour.",
        });
        onOpenChange(false);
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="glass-card w-full sm:max-w-2xl p-0 flex flex-col">
                <SheetHeader className="p-6 border-b border-border">
                    <SheetTitle>Modifier le Profil Public</SheetTitle>
                    <SheetDescription>Ces informations seront visibles par la communauté (X)yzz.</SheetDescription>
                </SheetHeader>
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <Card className="glass-card bg-background/30">
                        <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><User className="h-5 w-5" /> Informations Publiques</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2"><Label>Nom</Label><Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div>
                                <div className="space-y-2"><Label>Rôle / Métier</Label><Input value={profile.jobTitle} onChange={(e) => setProfile({ ...profile, jobTitle: e.target.value })} /></div>
                            </div>
                            <div className="space-y-2"><Label>Biographie</Label><Textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} rows={4} /></div>
                        </CardContent>
                    </Card>

                    <Card className="glass-card bg-background/30">
                        <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><LinkIcon className="h-5 w-5" /> Liens & Réseaux</CardTitle></CardHeader>
                        <CardContent className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2"><Label>Portfolio / Site Web</Label><Input value={profile.socialLinks.portfolio} onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, portfolio: e.target.value } })} placeholder="https://..." /></div>
                            <div className="space-y-2"><Label>Dribbble</Label><Input value={profile.socialLinks.dribbble} onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, dribbble: e.target.value } })} placeholder="https://dribbble.com/..." /></div>
                            <div className="space-y-2"><Label>GitHub</Label><Input value={profile.socialLinks.github} onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, github: e.target.value } })} placeholder="https://github.com/..." /></div>
                            <div className="space-y-2"><Label>Twitter / X</Label><Input value={profile.socialLinks.twitter} onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, twitter: e.target.value } })} placeholder="https://x.com/..." /></div>
                        </CardContent>
                    </Card>

                    <Card className="glass-card bg-background/30">
                         <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Briefcase className="h-5 w-5" /> Compétences</CardTitle></CardHeader>
                        <CardContent><Input value={profile.skills.join(', ')} onChange={(e) => setProfile({ ...profile, skills: e.target.value.split(',').map(s => s.trim()) })} placeholder="React, Motion Design, Écriture..." /></CardContent>
                    </Card>
                </div>
                <div className="p-6 border-t border-border mt-auto">
                    <Button onClick={handleSave} size="lg" className="w-full">
                        <Save className="mr-2 h-4 w-4" /> Enregistrer les modifications
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}

export default function PortfolioClient() {
    const [profile, setProfile] = useState(initialProfile);
    const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    return (
        <div className="w-full max-w-7xl mx-auto space-y-12">
            <ProfileHeader profile={profile} onEdit={() => setIsEditSheetOpen(true)} />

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
                        {mockProjects.map((project, i) => (
                             <motion.div key={project.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                <ProjectCard project={project} />
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
            
            <EditProfileSheet 
                open={isEditSheetOpen} 
                onOpenChange={setIsEditSheetOpen} 
                profile={profile}
                setProfile={setProfile}
            />
        </div>
    );
}
