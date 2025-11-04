
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Briefcase, Search, PlusCircle, ExternalLink, Bot, Sparkles, Send, FileText, Check, Shield, Star, Users, Map, Film, Code, Palette } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from '@/components/ui/badge';
import { collaborationPosts as initialPosts, type CollaborationPost } from '@/lib/collaborations-data';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import imageData from '@/lib/placeholder-images.json';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useIsClient } from '@/hooks/use-is-client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';

function ContactModal({ author, open, onOpenChange, onContacted }: { author: string, open: boolean, onOpenChange: (open: boolean) => void, onContacted: () => void }) {
    const { toast } = useToast();

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({ title: "Message envoyé !", description: `Votre message a bien été envoyé à ${author}.` });
        onContacted();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="glass-card">
                <form onSubmit={handleContactSubmit}>
                    <DialogHeader>
                        <DialogTitle>Contacter {author}</DialogTitle>
                        <DialogDescription>
                            Envoyez un message direct pour discuter d'une collaboration.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="contact-subject">Sujet</Label>
                            <Input id="contact-subject" defaultValue={`Collaboration : Opportunité de projet`} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="contact-message">Votre message</Label>
                            <Textarea id="contact-message" rows={5} placeholder={`Bonjour ${author}, je suis intéressé(e) par vos services...`} />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="ghost">Annuler</Button></DialogClose>
                        <Button type="submit"><Send className="mr-2 h-4 w-4" /> Envoyer</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

function TalentCard({ post, onContact, contacted }: { post: CollaborationPost, onContact: (author: string) => void, contacted: boolean }) {
    const userHandle = post.author.toLowerCase().replace(/\s+/g, '_');
    
    return (
        <Card className="glass-card flex flex-col group transition-all duration-300 hover:border-primary/30 hover:-translate-y-2 h-full">
            <CardContent className="p-6 flex-grow flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                    <Avatar className="w-16 h-16 border-4 border-background/50">
                        <AvatarImage src={post.avatar} alt={post.author} data-ai-hint={post.imageHint} />
                        <AvatarFallback>{post.author.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <CardTitle className="text-lg">{post.author}</CardTitle>
                        <CardDescription>{post.title}</CardDescription>
                    </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">{post.description}</p>
                
                <div className="flex flex-wrap gap-2">
                    {post.skills.slice(0, 3).map(skill => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                    {post.skills.length > 3 && <Badge variant="outline">+{post.skills.length - 3}</Badge>}
                </div>

                <div className="flex items-center gap-1 mt-4 text-xs text-muted-foreground">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span>4.8</span>
                    <span>(32 avis)</span>
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex flex-col items-stretch gap-2">
                <Button asChild variant="outline" className="w-full">
                    <Link href={`/u/${userHandle}`}>
                       Voir le portfolio <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                {contacted ? (
                     <Button asChild className="w-full">
                        <Link href={`/accounting?client=${encodeURIComponent(post.author)}&collaborationId=${post.id}`}>
                            <FileText className="mr-2 h-4 w-4" /> Créer un contrat
                        </Link>
                    </Button>
                ) : (
                    <Button className="w-full" onClick={() => onContact(post.author)}>
                        <Send className="mr-2 h-4 w-4" /> Contacter
                    </Button>
                )}
            </CardFooter>
        </Card>
    )
}

function ProjectCard({ post }: { post: CollaborationPost }) {
    const projectIcons: { [key: string]: React.ElementType } = {
        'Design': Palette,
        'Développement': Code,
        'Vidéo': Film,
        'Stratégie': Map
    };
    const Icon = projectIcons[post.skills[0]] || Briefcase;

    return (
        <Card className="glass-card flex flex-col group transition-all duration-300 hover:border-primary/30 hover:-translate-y-2 h-full">
            <CardHeader>
                 <div className="flex items-start gap-4">
                     <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                        <Icon className="h-6 w-6 text-primary"/>
                     </div>
                     <div>
                         <CardTitle className="text-lg">{post.title}</CardTitle>
                         <CardDescription>Par {post.author}</CardDescription>
                     </div>
                 </div>
            </CardHeader>
             <CardContent className="flex-grow">
                 <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{post.description}</p>
                 <div className="flex flex-wrap gap-2">
                     {post.skills.map(skill => (
                         <Badge key={skill} variant="destructive">{skill}</Badge>
                     ))}
                 </div>
            </CardContent>
            <CardFooter>
                 <Button className="w-full">Postuler</Button>
            </CardFooter>
        </Card>
    );
}

export default function CollaborationsClient() {
    const [posts, setPosts] = useState<CollaborationPost[]>(initialPosts);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('Tout');
    const categories = ['Tout', 'Design', 'Développement', 'Vidéo', 'Audio', 'Stratégie'];
    const { toast } = useToast();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [contactingAuthor, setContactingAuthor] = useState<string | null>(null);
    const [contactedPosts, setContactedPosts] = useState<Set<number>>(new Set());
    const isClient = useIsClient();

    useEffect(() => {
        if (isClient) {
            const savedContacts = localStorage.getItem('contactedPosts');
            if (savedContacts) {
                setContactedPosts(new Set(JSON.parse(savedContacts)));
            }
        }
    }, [isClient]);

    const handleSetContacted = (postId: number) => {
        setContactedPosts(prev => {
            const newSet = new Set(prev);
            newSet.add(postId);
            localStorage.setItem('contactedPosts', JSON.stringify(Array.from(newSet)));
            return newSet;
        });
    };

    const talents = posts.filter(p => p.type === 'Offre de service' || p.type === 'Portfolio');
    const projects = posts.filter(p => p.type === 'Recherche de projet');
    const aiMatchedTalent = talents[1];
    const aiMatchedProject = projects[0];

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Rechercher par compétence (ex: React, Motion Design...)" 
                        className="pl-9 bg-background/50" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="w-full md:w-[220px] bg-background/50">
                        <SelectValue placeholder="Catégorie" />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                        {categories.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 <Button size="lg" className="w-full md:w-auto">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Publier une annonce
                </Button>
            </div>
            
            <Tabs defaultValue="talents" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="talents">Trouver des Talents</TabsTrigger>
                    <TabsTrigger value="projects">Découvrir des Projets</TabsTrigger>
                    <TabsTrigger value="dashboard">Mes Collaborations</TabsTrigger>
                </TabsList>
                
                <TabsContent value="talents" className="mt-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        <Card className="glass-card md:col-span-2 lg:col-span-1 xl:col-span-2 bg-gradient-to-br from-primary/20 via-background to-background">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><Bot className="h-6 w-6 text-primary" />Matching par Oria</CardTitle>
                                <CardDescription>Basé sur vos projets, voici le profil idéal pour votre court-métrage.</CardDescription>
                            </CardHeader>
                            <CardContent>
                               <TalentCard 
                                    post={aiMatchedTalent} 
                                    onContact={() => setContactingAuthor(aiMatchedTalent.author)}
                                    contacted={contactedPosts.has(aiMatchedTalent.id)} 
                                />
                            </CardContent>
                        </Card>
                        {talents.map(post => (
                           <TalentCard 
                                key={post.id} 
                                post={post} 
                                onContact={() => setContactingAuthor(post.author)}
                                contacted={contactedPosts.has(post.id)} 
                            />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="projects" className="mt-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                         {projects.map(post => <ProjectCard key={post.id} post={post} />)}
                    </div>
                </TabsContent>

                 <TabsContent value="dashboard" className="mt-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                             <Card className="glass-card">
                                 <CardHeader><CardTitle>Projets en cours</CardTitle></CardHeader>
                                <CardContent className="space-y-4">
                                     <Card className="bg-background/50">
                                        <CardHeader>
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <CardTitle className="text-lg">Court-métrage "Nébuleuse"</CardTitle>
                                                    <CardDescription>Avec Studio Nébula</CardDescription>
                                                </div>
                                                <Badge>En cours</Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <Label>Progression</Label>
                                            <Progress value={60} className="mt-1" />
                                            <p className="text-xs text-muted-foreground mt-2">Échéance : 30/09/2024</p>
                                        </CardContent>
                                         <CardFooter className="gap-2">
                                            <Button size="sm" variant="outline">Ouvrir l'espace projet</Button>
                                            <Button size="sm" variant="outline"><FileText className="mr-2 h-4 w-4"/>Gérer le contrat</Button>
                                         </CardFooter>
                                    </Card>
                                </CardContent>
                            </Card>
                        </div>
                        <div className="lg:col-span-1 space-y-8">
                            <Card className="glass-card">
                                <CardHeader><CardTitle>Budget & Paiements</CardTitle></CardHeader>
                                <CardContent className="space-y-2">
                                     <div className="flex justify-between items-baseline">
                                        <span className="text-muted-foreground">En attente (Escrow)</span>
                                        <span className="font-bold text-2xl">2,500€</span>
                                    </div>
                                    <Button className="w-full"><Shield className="mr-2 h-4 w-4"/>Valider & Payer</Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
            
            {contactingAuthor && (
                <ContactModal 
                    author={contactingAuthor}
                    open={!!contactingAuthor}
                    onOpenChange={(open) => !open && setContactingAuthor(null)}
                    onContacted={() => {
                        const post = posts.find(p => p.author === contactingAuthor);
                        if(post) handleSetContacted(post.id);
                    }}
                />
            )}
        </div>
    );
}
