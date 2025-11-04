
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GitBranch, Globe, Rocket, CheckCircle, XCircle, Clock, MoreHorizontal, FileTerminal, Power } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

const projects = [
    { id: 'proj_site_vitrine', name: 'Site Vitrine (X)yzz.ai', lastDeploy: 'il y a 2 heures', status: 'Succès' },
    { id: 'proj_api_backend', name: 'API Backend', lastDeploy: 'il y a 1 jour', status: 'Succès' },
    { id: 'proj_app_mobile', name: 'Application Mobile (X)sync', lastDeploy: 'il y a 3 jours', status: 'Échoué' },
];

const deployments = {
    'proj_site_vitrine': [
        { id: 'dpl_1', commit: 'feat: add pricing page', time: 'il y a 2 heures', duration: '1m 32s', status: 'Succès' },
        { id: 'dpl_2', commit: 'fix: responsive header', time: 'il y a 5 heures', duration: '1m 15s', status: 'Succès' },
        { id: 'dpl_3', commit: 'refactor: state management', time: 'il y a 8 heures', duration: '1m 45s', status: 'Succès' },
    ],
    'proj_api_backend': [
        { id: 'dpl_4', commit: 'feat: add new endpoint', time: 'il y a 1 jour', duration: '2m 10s', status: 'Succès' },
    ],
    'proj_app_mobile': [
         { id: 'dpl_5', commit: 'feat: integrate new login flow', time: 'il y a 3 jours', duration: '3m 05s', status: 'Échoué' },
    ],
};

const domains = {
    'proj_site_vitrine': [{ name: 'xyzz.ai', isPrimary: true }, { name: 'preview.xyzz.ai', isPrimary: false }],
    'proj_api_backend': [{ name: 'api.xyzz.ai', isPrimary: true }],
    'proj_app_mobile': [],
}

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Succès':
            return <Badge className="bg-green-500/10 text-green-400 border-green-500/20"><CheckCircle className="mr-1 h-3 w-3" />Succès</Badge>;
        case 'Échoué':
            return <Badge variant="destructive"><XCircle className="mr-1 h-3 w-3" />Échoué</Badge>;
        case 'En cours':
            return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20"><Clock className="mr-1 h-3 w-3" />En cours</Badge>;
        default:
            return <Badge variant="secondary">{status}</Badge>;
    }
};

export default function XForgeClient() {
    const [activeProject, setActiveProject] = useState(projects[0]);

    return (
        <Card className="glass-card w-full max-w-6xl mx-auto p-0">
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[70vh]">
                {/* Sidebar */}
                <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-border/50 p-4">
                    <h2 className="text-lg font-semibold px-2 mb-4">Projets</h2>
                    <div className="space-y-2">
                        {projects.map(project => (
                            <button 
                                key={project.id}
                                onClick={() => setActiveProject(project)}
                                className={`w-full text-left p-3 rounded-lg flex items-start gap-3 transition-colors ${activeProject.id === project.id ? 'bg-primary/10' : 'hover:bg-muted/50'}`}
                            >
                                <div className="w-8 h-8 flex-shrink-0 bg-background/50 rounded-md flex items-center justify-center mt-1">
                                    <Power className="h-5 w-5"/>
                                </div>
                                <div>
                                    <p className="font-semibold text-sm">{project.name}</p>
                                    <p className="text-xs text-muted-foreground">Déployé {project.lastDeploy}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Content */}
                <div className="md:col-span-9 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-bold">{activeProject.name}</h1>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                <GitBranch className="h-4 w-4"/>
                                <span>main</span>
                                {getStatusBadge(activeProject.status)}
                            </div>
                        </div>
                        <Button>
                            <Rocket className="mr-2 h-4 w-4" />
                            Nouveau déploiement
                        </Button>
                    </div>

                    <Tabs defaultValue="deployments">
                        <TabsList className="bg-muted/50">
                            <TabsTrigger value="deployments">Déploiements</TabsTrigger>
                            <TabsTrigger value="domains">Domaines</TabsTrigger>
                            <TabsTrigger value="integrations">Intégrations</TabsTrigger>
                        </TabsList>

                        <TabsContent value="deployments" className="mt-4">
                            <Card className="glass-card">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Commit</TableHead>
                                            <TableHead>Statut</TableHead>
                                            <TableHead>Durée</TableHead>
                                            <TableHead>Date</TableHead>
                                            <TableHead></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {(deployments[activeProject.id as keyof typeof deployments] || []).map(deploy => (
                                            <TableRow key={deploy.id}>
                                                <TableCell className="font-mono text-xs">{deploy.commit}</TableCell>
                                                <TableCell>{getStatusBadge(deploy.status)}</TableCell>
                                                <TableCell>{deploy.duration}</TableCell>
                                                <TableCell>{deploy.time}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </Card>
                        </TabsContent>
                         <TabsContent value="domains" className="mt-4">
                            <Card className="glass-card">
                                <CardHeader>
                                    <CardTitle>Domaines</CardTitle>
                                    <CardDescription>Gérez les domaines associés à votre projet.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {(domains[activeProject.id as keyof typeof domains] || []).map(domain => (
                                        <div key={domain.name} className="flex items-center justify-between p-3 bg-background/50 rounded-md mb-2">
                                            <div className="flex items-center gap-2">
                                                <Globe className="h-4 w-4 text-muted-foreground"/>
                                                <span className="font-semibold">{domain.name}</span>
                                                {domain.isPrimary && <Badge>Primaire</Badge>}
                                            </div>
                                            <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                        </div>
                                    ))}
                                     {domains[activeProject.id as keyof typeof domains]?.length === 0 && <p className="text-sm text-muted-foreground">Aucun domaine configuré.</p>}
                                </CardContent>
                            </Card>
                        </TabsContent>
                         <TabsContent value="integrations" className="mt-4">
                             <Card className="glass-card">
                                <CardHeader>
                                    <CardTitle>Intégrations</CardTitle>
                                    <CardDescription>Connectez (X)forge à vos outils préférés.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between p-4 bg-background/50 rounded-md">
                                        <div className="flex items-center gap-4">
                                            <GitBranch className="h-8 w-8 text-primary"/>
                                            <div>
                                                <p className="font-semibold">GitHub</p>
                                                <p className="text-sm text-muted-foreground">Déploiement continu depuis votre dépôt.</p>
                                            </div>
                                        </div>
                                        <Button variant="secondary">Connecté</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </Card>
    );
}
