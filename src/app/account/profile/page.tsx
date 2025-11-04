
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { User, Link as LinkIcon, Briefcase, Save, Edit, Eye, MessageSquare, Dribbble, Github, Twitter, LayoutGrid, List } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from '@/components/ui/sheet';
import { useAuth } from '@/components/auth-component';
import { useRouter } from 'next/navigation';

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
};

function EditProfileSheet({ open, onOpenChange, profile, setProfile }: { open: boolean, onOpenChange: (open: boolean) => void, profile: typeof initialProfile, setProfile: (p: typeof initialProfile) => void }) {
    const { toast } = useToast();

    const handleSave = () => {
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

const ProfilePage = () => {
  const [profile, setProfile] = useState(initialProfile);
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const userHandle = user?.displayName?.toLowerCase().replace(/\s+/g, '_') || 'johndoe_creative';

  return (
    <>
      <main className="flex-1 flex flex-col items-center justify-center container mx-auto px-4 md:px-6 py-24 md:py-32">
        <div className="w-full max-w-4xl mx-auto space-y-8">
            <h1 className="text-4xl font-bold">Mon Profil Public</h1>
            <p className="text-muted-foreground text-lg">
                C'est ici que vous gérez les informations que la communauté (X)yzz verra de vous.
            </p>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Votre Vitrine</CardTitle>
                    <CardDescription>
                        Soignez votre profil pour attirer des collaborations et partager votre travail.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="flex flex-col sm:flex-row gap-4">
                        <Button asChild className="flex-1" size="lg">
                            <Link href={`/u/${userHandle}`}>
                                <Eye className="mr-2 h-5 w-5" />
                                Voir mon profil public
                            </Link>
                        </Button>
                        <Button variant="outline" className="flex-1" size="lg" onClick={() => setIsEditSheetOpen(true)}>
                            <Edit className="mr-2 h-5 w-5" />
                            Modifier mes informations
                        </Button>
                     </div>
                </CardContent>
            </Card>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Prêt à collaborer ?</CardTitle>
                    <CardDescription>
                        Explorez les opportunités et trouvez votre prochain projet ou partenaire créatif.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild size="lg" className="w-full">
                        <Link href="/collaborations">
                            <MessageSquare className="mr-2 h-5 w-5" />
                            Aller sur (X)collaborate
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>

         <EditProfileSheet 
            open={isEditSheetOpen} 
            onOpenChange={setIsEditSheetOpen} 
            profile={profile}
            setProfile={setProfile}
        />
      </main>
    </>
  );
}

export default ProfilePage;

    