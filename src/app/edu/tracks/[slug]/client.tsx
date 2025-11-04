
'use client';

import { notFound } from 'next/navigation';
import { learningTracks, type LearningTrack } from '@/lib/edu-data';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Check, Clock, Code, Palette, PlayCircle, Star, Video, Zap, Music, BrainCircuit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const trackIcons: { [key: string]: React.ElementType } = {
    'design': Palette,
    'dev': Code,
    'video': Video,
    'audio': Music,
    'strategy': BrainCircuit
};

export default function TrackDetailClient({ slug }: { slug: string }) {
    const track = learningTracks.find(t => t.slug === slug);

    if (!track) {
        notFound();
    }

    const Icon = trackIcons[track.category] || BookOpen;

    const totalLessons = track.modules.reduce((sum, module) => sum + module.lessons.length, 0);
    const completedLessons = 5; // Mock data
    const progressPercentage = (completedLessons / totalLessons) * 100;
    
    return (
        <div className="container mx-auto px-4 md:px-6 py-28 md:py-36">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mb-8"
                >
                    <Button asChild variant="ghost">
                        <Link href="/edu">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour aux parcours
                        </Link>
                    </Button>
                </motion.div>

                <motion.header 
                    className="space-y-4 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-2xl border border-primary/20 w-fit">
                            <Icon className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{track.title}</h1>
                             <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                                <Badge variant="outline">{track.level}</Badge>
                                <span>{track.duration}</span>
                                <span>{track.modules.length} modules</span>
                            </div>
                        </div>
                    </div>
                </motion.header>

                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                 >
                    <Card className="glass-card mb-12">
                        <CardHeader>
                            <CardTitle>Votre Progression</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Progress value={progressPercentage} className="w-full h-3 mb-2" />
                            <p className="text-sm text-muted-foreground">Vous avez complété {completedLessons} sur {totalLessons} leçons.</p>
                        </CardContent>
                    </Card>
                 </motion.div>


                <div className="space-y-12">
                    {track.modules.map((module, moduleIndex) => (
                        <motion.div 
                            key={module.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 + moduleIndex * 0.1 }}
                        >
                            <h2 className="text-2xl font-bold mb-6">Module {moduleIndex + 1}: {module.title}</h2>
                            <div className="space-y-4">
                                {module.lessons.map((lesson, lessonIndex) => (
                                    <Link key={lesson.id} href={`/edu/lesson/${lesson.id}`} className="block">
                                        <Card className="glass-card bg-background/50 hover:bg-background/70 transition-colors">
                                            <CardContent className="p-4 flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                                        {lesson.type === 'video' && <PlayCircle className="h-5 w-5 text-primary"/>}
                                                        {lesson.type === 'lab' && <Zap className="h-5 w-5 text-primary"/>}
                                                        {lesson.type === 'quiz' && <Star className="h-5 w-5 text-primary"/>}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold">{lesson.title}</p>
                                                        <p className="text-sm text-muted-foreground flex items-center gap-2"><Clock className="h-3 w-3"/>{lesson.duration} min</p>
                                                    </div>
                                                </div>
                                                <Check className="h-6 w-6 text-green-500" />
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
