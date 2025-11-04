
'use client';

import { notFound } from 'next/navigation';
import { learningTracks } from '@/lib/edu-data';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Play, Zap, FileText, Bot, ArrowRight, ArrowDown } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function LessonClient({ id }: { id: string }) {
    const { toast } = useToast();
    const router = useRouter();

    const lesson = learningTracks.flatMap(t => t.modules).flatMap(m => m.lessons).find(l => l.id === id);

    if (!lesson) {
        notFound();
    }
    
    const track = learningTracks.find(t => t.modules.some(m => m.lessons.some(l => l.id === id)));

    const handleOpenInXOS = (app: string, prompt?: string) => {
        const params = new URLSearchParams();
        params.set('open', app);
        if (prompt) {
            params.set('prompt', prompt);
        }
        router.push(`/xos?${params.toString()}`);
        toast({ title: `Ouverture de ${app}...`, description: "L'application se lance dans votre environnement (X)OS." });
    }

    return (
        <div className="container mx-auto px-4 md:px-6 py-28 md:py-36">
            <div className="max-w-4xl mx-auto mb-8">
                 <Button asChild variant="ghost">
                    <Link href="/edu/tracks">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour à tous les parcours
                    </Link>
                </Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="mb-8">
                        <Button asChild variant="outline">
                            <Link href={`/edu/tracks/${track?.slug}`}>
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Revenir au parcours : {track?.title}
                            </Link>
                        </Button>
                    </div>

                    <div className="aspect-video bg-black rounded-lg mb-8 flex items-center justify-center">
                        <Play className="h-16 w-16 text-white/50" />
                    </div>

                    <h1 className="text-3xl font-bold mb-2">{lesson.title}</h1>
                    <p className="text-muted-foreground">{lesson.description}</p>
                </div>
                
                <div className="lg:col-span-1">
                    <Card className="glass-card sticky top-28">
                        <CardHeader>
                            <CardTitle>Studio Pratique</CardTitle>
                            <CardDescription>Mettez en pratique ce que vous avez appris.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           {lesson.lab?.steps.map((step, index) => (
                               <div key={index} className="space-y-3 p-4 rounded-lg bg-background/50 border border-border">
                                   <div className="flex items-start gap-3">
                                        <Checkbox id={`step-${index}`} className="mt-1" />
                                        <label htmlFor={`step-${index}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                            {step.instruction}
                                        </label>
                                   </div>
                                   {step.action && (
                                       <Button size="sm" variant="secondary" className="w-full" onClick={() => handleOpenInXOS(step.action!.app, step.action!.prompt)}>
                                          <Zap className="mr-2 h-4 w-4"/> Ouvrir {step.action.app}
                                       </Button>
                                   )}
                               </div>
                           ))}
                           {lesson.lab?.assistant && (
                                <Button variant="outline" className="w-full gap-2">
                                    <Bot className="h-4 w-4"/> Demander de l'aide à Oria
                                </Button>
                           )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
