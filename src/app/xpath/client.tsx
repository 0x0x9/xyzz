
'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, X, Folder, FileText, ImageIcon, Users, BrainCircuit, Link as LinkIcon, Calendar, Film, Check, Plus } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import type { Doc } from '@/ai/types';

type NodeType = 'Project' | 'File' | 'Idea' | 'User' | 'Event' | 'Tool';
type Node = {
  id: string;
  label: string;
  type: NodeType;
  group: string;
  connections: string[];
  details?: Record<string, string>;
};

const initialMockData: Node[] = [
  { id: 'proj-nebula', label: 'Projet Nébuleuse', type: 'Project', group: 'Projects', connections: ['user-alice', 'file-script', 'file-concept1', 'event-kickoff', 'tool-motion'], details: { Statut: 'En cours', "Échéance": '2024-12-15' } },
  { id: 'user-alice', label: 'Alice Martin', type: 'User', group: 'People', connections: ['proj-nebula', 'file-script'], details: { Rôle: 'Scénariste', Email: 'alice@example.com' } },
  { id: 'file-script', label: 'script-v3.md', type: 'File', group: 'Files', connections: ['proj-nebula', 'user-alice'], details: { Taille: '128 Ko', 'Modifié le': '2024-07-28' } },
  { id: 'file-concept1', label: 'vaisseau.png', type: 'File', group: 'Files', connections: ['proj-nebula'], details: { Taille: '2.5 Mo', 'Créé le': '2024-07-24' } },
  { id: 'event-kickoff', label: 'Kick-off Nébuleuse', type: 'Event', group: 'Events', connections: ['proj-nebula', 'user-alice'], details: { Date: '2024-07-20', Lieu: '(X)connect' } },
  { id: 'idea-sequel', label: 'Idée de suite', type: 'Idea', group: 'Ideas', connections: ['proj-nebula', 'user-alice'], details: { "Niveau de priorité": 'Moyen' } },
  { id: 'tool-motion', label: '(X)motion', type: 'Tool', group: 'Tools', connections: ['proj-nebula'], details: { "Utilisation": "Storyboarding & Animatique" } },
];

const NODE_CONFIG: Record<NodeType, { icon: React.ElementType, color: string }> = {
    Project: { icon: Folder, color: 'bg-blue-500' },
    File: { icon: FileText, color: 'bg-green-500' },
    Idea: { icon: BrainCircuit, color: 'bg-purple-500' },
    User: { icon: Users, color: 'bg-orange-500' },
    Event: { icon: Calendar, color: 'bg-red-500' },
    Tool: { icon: Film, color: 'bg-yellow-500' },
};

const GROUPS: NodeType[] = ['Project', 'File', 'User', 'Idea', 'Event', 'Tool'];

function NodePoint({ node, onClick, isSelected, isConnected }: { node: Node, onClick: (node: Node) => void, isSelected: boolean, isConnected: boolean }) {
    const { icon: Icon, color } = NODE_CONFIG[node.type];
    return (
        <motion.button
            onClick={() => onClick(node)}
            className="absolute p-1 rounded-full bg-background/80 backdrop-blur-sm shadow-lg flex items-center gap-2 transform -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ 
                opacity: 1, 
                scale: isSelected ? 1.15 : 1,
                boxShadow: isSelected ? `0 0 0 4px hsl(var(--primary) / 0.5)` : (isConnected ? `0 0 0 2px hsl(var(--primary) / 0.3)` : '0 4px 6px rgba(0,0,0,0.1)'),
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.2, zIndex: 10 }}
        >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}/20 text-white`}>
                <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
            </div>
        </motion.button>
    )
}

function InspectorPanel({ node, allNodes, onNodeClick, onClose }: { node: Node, allNodes: Node[], onNodeClick: (node: Node) => void, onClose: () => void }) {
    const { icon: Icon, color } = NODE_CONFIG[node.type];
    const incomingConnections = allNodes.filter(n => n.connections.includes(node.id));
    const outgoingConnections = allNodes.filter(n => node.connections.includes(n.id));

    return (
        <motion.div
            key={node.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="glass-card bg-background/50 p-4 rounded-xl h-full flex flex-col"
        >
            <div className="flex-shrink-0 flex justify-between items-start">
                <div>
                    <Badge style={{ backgroundColor: `${color}20`, color: color.replace('bg-', 'text-')}}>{node.type}</Badge>
                    <h3 className="text-xl font-bold mt-2">{node.label}</h3>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}><X className="h-4 w-4"/></Button>
            </div>
            <Separator className="my-4"/>
            <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar">
                {node.details && (
                    <div>
                        <h4 className="text-sm font-semibold mb-2">Détails</h4>
                        <div className="text-xs space-y-1 text-muted-foreground">
                            {Object.entries(node.details).map(([key, value]) => (
                                <p key={key}><strong className="text-foreground/80">{key}:</strong> {value}</p>
                            ))}
                        </div>
                    </div>
                )}
                <Separator/>
                <div>
                    <h4 className="text-sm font-semibold mb-2">Connexions</h4>
                    <div className="space-y-1">
                        {outgoingConnections.length > 0 && <h5 className="text-xs text-muted-foreground font-bold">Sortantes</h5>}
                        {outgoingConnections.map(connNode => {
                            const { icon: ConnIcon } = NODE_CONFIG[connNode.type];
                            return (
                                <Button key={connNode.id} variant="ghost" size="sm" className="w-full justify-start gap-2" onClick={() => onNodeClick(connNode)}>
                                    <ConnIcon className="h-4 w-4" /> {connNode.label}
                                </Button>
                            );
                        })}
                    </div>
                     <div className="space-y-1 mt-2">
                        {incomingConnections.length > 0 && <h5 className="text-xs text-muted-foreground font-bold">Entrantes</h5>}
                        {incomingConnections.map(connNode => {
                             const { icon: ConnIcon } = NODE_CONFIG[connNode.type];
                             return (
                                <Button key={connNode.id} variant="ghost" size="sm" className="w-full justify-start gap-2" onClick={() => onNodeClick(connNode)}>
                                    <ConnIcon className="h-4 w-4" /> {connNode.label}
                                </Button>
                             );
                        })}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function XPathClient() {
    const [searchTerm, setSearchTerm] = useState('');
    const [nodes, setNodes] = useState<Node[]>(initialMockData);
    const [activeNode, setActiveNode] = useState<Node | null>(null);
    const [visibleTypes, setVisibleTypes] = useState<NodeType[]>(GROUPS);
    const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
    const [newNodeLabel, setNewNodeLabel] = useState('');
    const [newNodeType, setNewNodeType] = useState<NodeType>('Idea');
    const [newNodeConnection, setNewNodeConnection] = useState<string>('none');
    const { toast } = useToast();

    const filteredNodes = useMemo(() => {
        let currentNodes = nodes.filter(node => visibleTypes.includes(node.type));
        if (searchTerm) {
            const lowerCaseSearch = searchTerm.toLowerCase();
            currentNodes = currentNodes.filter(node => node.label.toLowerCase().includes(lowerCaseSearch));
        }
        return currentNodes;
    }, [nodes, searchTerm, visibleTypes]);
    
    const nodePositions = useMemo(() => {
        const positions: Record<string, { x: string; y: string }> = {};
        const groupCount = GROUPS.length;
        const radius = 38; // %
        const center = { x: 50, y: 50 };

        GROUPS.forEach((groupType, groupIndex) => {
            const nodesInGroup = filteredNodes.filter(n => n.type === groupType);
            const groupAngle = (groupIndex / groupCount) * 2 * Math.PI;

            nodesInGroup.forEach((node, nodeIndex) => {
                const nodeRadius = radius - (nodeIndex * 5);
                positions[node.id] = {
                    x: `${center.x + nodeRadius * Math.cos(groupAngle + (nodeIndex * 0.1))}%`,
                    y: `${center.y + nodeRadius * Math.sin(groupAngle + (nodeIndex * 0.1))}%`,
                };
            });
        });
        return positions;
    }, [filteredNodes]);
    
    const handleTypeToggle = (type: NodeType) => {
        setVisibleTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
    }

    const connectedNodeIds = useMemo(() => {
        if (!activeNode) return new Set();
        const ids = new Set(activeNode.connections);
        nodes.forEach(node => {
            if (node.connections.includes(activeNode.id)) {
                ids.add(node.id);
            }
        });
        return ids;
    }, [activeNode, nodes]);

    const handleCreateNode = () => {
        if (!newNodeLabel.trim()) {
            toast({ variant: 'destructive', description: "Le nom du nœud est requis." });
            return;
        }

        const newNode: Node = {
            id: `node-${Date.now()}`,
            label: newNodeLabel.trim(),
            type: newNodeType,
            group: `${newNodeType}s`,
            connections: (newNodeConnection && newNodeConnection !== 'none') ? [newNodeConnection] : [],
        };
        
        setNodes(prev => [...prev, newNode]);
        setCreateDialogOpen(false);
        setNewNodeLabel('');
        setNewNodeConnection('none');
        toast({ title: "Nœud créé !", description: `"${newNode.label}" a été ajouté au graphe.` });
    };

    return (
        <Card className="glass-card w-full min-h-[80vh] flex flex-col p-0">
            <CardHeader className="flex-row items-center justify-between p-4 border-b border-white/10">
                <div className="relative w-full max-w-lg">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Rechercher dans votre écosystème..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
                        <DialogTrigger asChild>
                            <Button><Plus className="mr-2 h-4 w-4"/>Nouveau Nœud</Button>
                        </DialogTrigger>
                        <DialogContent className="glass-card">
                            <DialogHeader>
                                <DialogTitle>Créer un nouvel élément</DialogTitle>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="node-label">Nom de l'élément</Label>
                                    <Input id="node-label" value={newNodeLabel} onChange={e => setNewNodeLabel(e.target.value)} placeholder="Ex: Mon nouveau projet" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="node-type">Type</Label>
                                    <Select value={newNodeType} onValueChange={v => setNewNodeType(v as NodeType)}>
                                        <SelectTrigger id="node-type"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            {GROUPS.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="node-connection">Connecter à (Optionnel)</Label>
                                     <Select value={newNodeConnection} onValueChange={setNewNodeConnection}>
                                        <SelectTrigger id="node-connection"><SelectValue placeholder="Sélectionner un nœud existant..." /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="none">Aucune connexion</SelectItem>
                                            {nodes.map(n => <SelectItem key={n.id} value={n.id}>{n.label}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="ghost" onClick={() => setCreateDialogOpen(false)}>Annuler</Button>
                                <Button onClick={handleCreateNode}>Créer</Button>
                            </div>
                        </DialogContent>
                    </Dialog>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline">Filtres ({visibleTypes.length}/{GROUPS.length})</Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-56 glass-card">
                            <div className="space-y-2">
                                {GROUPS.map(type => (
                                    <div key={type} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={`filter-${type}`}
                                            checked={visibleTypes.includes(type)}
                                            onCheckedChange={() => handleTypeToggle(type)}
                                        />
                                        <label htmlFor={`filter-${type}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                            {type}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </PopoverContent>
                    </Popover>
                </div>
            </CardHeader>
            <CardContent className="flex-1 p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 relative bg-black/20 rounded-xl overflow-hidden border border-white/10">
                    <svg width="100%" height="100%" className="absolute inset-0 z-0">
                        <defs><pattern id="smallGrid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.08)" /></pattern></defs>
                        <rect width="100%" height="100%" fill="url(#smallGrid)" />
                    </svg>

                     <svg width="100%" height="100%" className="absolute inset-0 z-0">
                        {filteredNodes.map(node =>
                            node.connections.map(connId => {
                                const targetNode = filteredNodes.find(n => n.id === connId);
                                if (!targetNode || !nodePositions[node.id] || !nodePositions[targetNode.id]) return null;
                                
                                const isConnectedToActive = activeNode && (activeNode.id === node.id || activeNode.id === connId);
                                
                                return (
                                     <motion.line
                                        key={`${node.id}-${connId}`}
                                        x1={nodePositions[node.id].x} y1={nodePositions[node.id].y}
                                        x2={nodePositions[targetNode.id].x} y2={nodePositions[targetNode.id].y}
                                        stroke={isConnectedToActive ? "hsl(var(--primary))" : "rgba(255, 255, 255, 0.1)"}
                                        strokeWidth="2"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1, strokeOpacity: isConnectedToActive ? 1 : 0.4 }}
                                        transition={{ pathLength: { duration: 1, delay: 0.5 }, strokeOpacity: { duration: 0.3 } }}
                                    />
                                );
                            })
                        )}
                    </svg>

                    {filteredNodes.map(node => (
                        <div key={node.id} style={{ left: nodePositions[node.id]?.x, top: nodePositions[node.id]?.y, position: 'absolute' }}>
                           <NodePoint 
                                node={node} 
                                onClick={setActiveNode} 
                                isSelected={activeNode?.id === node.id}
                                isConnected={connectedNodeIds.has(node.id)}
                            />
                        </div>
                    ))}
                </div>
                <div className="md:col-span-1">
                    <AnimatePresence>
                        {activeNode ? (
                             <InspectorPanel node={activeNode} allNodes={nodes} onNodeClick={setActiveNode} onClose={() => setActiveNode(null)} />
                        ) : (
                            <div className="flex items-center justify-center h-full text-center text-muted-foreground p-8 rounded-xl bg-black/10 border border-dashed border-white/10">
                                <p>Sélectionnez un nœud pour voir ses détails et ses connexions.</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
