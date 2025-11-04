
'use client';

import { BarChart, AreaChart, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer, Bar, Area, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Lightbulb, Clock, Sparkles, Workflow, Folder, BarChart as BarChartIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';

const activityData = [
  { day: 'Lun', 'Activité Créative': 4 },
  { day: 'Mar', 'Activité Créative': 6 },
  { day: 'Mer', 'Activité Créative': 5 },
  { day: 'Jeu', 'Activité Créative': 8 },
  { day: 'Ven', 'Activité Créative': 7 },
  { day: 'Sam', 'Activité Créative': 9 },
  { day: 'Dim', 'Activité Créative': 6 },
];

const toolUsageData = [
  { name: '(X)frame', 'Heures': 12 },
  { name: '(X).alpha', 'Heures': 9 },
  { name: 'Maestro', 'Heures': 7 },
  { name: '(X)image', 'Heures': 5 },
  { name: '(X)motion', 'Heures': 4 },
];

const recommendations = [
    { title: "Optimisez votre workflow 'Maquette'", description: "Vous utilisez souvent (X)frame puis (X).alpha. Essayez de générer des composants plus complexes directement depuis (X)frame pour accélérer." },
    { title: "Explorez (X)muse", description: "Votre utilisation de (X)motion est fréquente. (X)muse pourrait vous aider à trouver l'inspiration musicale parfaite pour vos vidéos." },
    { title: "Automatisez vos exports", description: "Créez un workflow 'Clone' pour exporter automatiquement vos rendus dans différents formats à la fin de la journée." }
];

const projectsData = [
    { name: 'Projet Nébuleuse', timeSpent: '25h', completion: 75, topTool: '(X)motion' },
    { name: 'Lancement Marque de Vêtements', timeSpent: '12h', completion: 40, topTool: '(X)brand' },
    { name: 'Identité Visuelle - Nova', timeSpent: '6h', completion: 90, topTool: '(X)frame' },
];

const StatCard = ({ title, value, icon: Icon }: { title: string, value: string, icon: React.ElementType }) => (
    <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
);

const OverviewTab = () => (
    <div className="space-y-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatCard title="Temps de Création (semaine)" value="43 Heures" icon={Clock} />
            <StatCard title="Outil le plus utilisé" value="(X)frame" icon={Sparkles} />
            <StatCard title="Projets Actifs" value="3" icon={Workflow} />
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
            <Card className="glass-card lg:col-span-4">
                <CardHeader>
                    <CardTitle>Activité Créative</CardTitle>
                    <CardDescription>Vos sessions de travail des 7 derniers jours.</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                     <ResponsiveContainer width="100%" height={350}>
                        <AreaChart data={activityData}>
                            <defs>
                                <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}h`} />
                            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background) / 0.8)', borderColor: 'hsl(var(--border))' }} />
                            <Area type="monotone" dataKey="Activité Créative" stroke="hsl(var(--primary))" fill="url(#colorActivity)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
             <Card className="glass-card lg:col-span-3">
                <CardHeader>
                    <CardTitle>Temps passé par Outil</CardTitle>
                    <CardDescription>Répartition de votre temps cette semaine.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={toolUsageData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                            <XAxis type="number" hide />
                            <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} width={80} />
                            <Tooltip cursor={{ fill: 'hsl(var(--accent) / 0.1)' }} contentStyle={{ backgroundColor: 'hsl(var(--background) / 0.8)', borderColor: 'hsl(var(--border))' }} />
                            <Bar dataKey="Heures" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>

        <Card className="glass-card">
             <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-6 w-6 text-yellow-400"/>
                    <span>Suggestions d'Oria</span>
                </CardTitle>
                <CardDescription>Des pistes pour optimiser votre façon de créer.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-4">
                {recommendations.map((rec, i) => (
                     <motion.div key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 * i }}
                     >
                        <Card className="bg-background/50 h-full">
                            <CardHeader>
                                <CardTitle className="text-base">{rec.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">{rec.description}</p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </CardContent>
        </Card>
    </div>
);

const ProjectsTab = () => (
     <Card className="glass-card">
        <CardHeader>
            <CardTitle>Détails par Projet</CardTitle>
            <CardDescription>Analyse de la performance et de l'utilisation des ressources pour chaque projet actif.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Projet</TableHead>
                        <TableHead>Temps Passé</TableHead>
                        <TableHead>Outil Principal</TableHead>
                        <TableHead className="w-[200px]">Progression</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {projectsData.map((project) => (
                        <TableRow key={project.name}>
                            <TableCell className="font-medium">{project.name}</TableCell>
                            <TableCell>{project.timeSpent}</TableCell>
                            <TableCell>{project.topTool}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Progress value={project.completion} className="w-[60%]" />
                                    <span className="text-xs text-muted-foreground">{project.completion}%</span>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
);

export default function XInsightClient() {
    return (
         <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto">
                <TabsTrigger value="overview"><BarChartIcon className="mr-2 h-4 w-4"/>Vue d'ensemble</TabsTrigger>
                <TabsTrigger value="projects"><Folder className="mr-2 h-4 w-4"/>Projets</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
                <OverviewTab />
            </TabsContent>
            <TabsContent value="projects">
                <ProjectsTab />
            </TabsContent>
        </Tabs>
    );
}

    