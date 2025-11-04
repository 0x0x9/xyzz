'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Palette, Image as ImageIcon, Download, Layers, Brush, Eraser, Move, Maximize, MousePointer2, Wand2, Plus, Trash2, Eye, EyeOff, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { LoadingState } from '../loading-state';
import AiLoadingAnimation from '../ui/ai-loading-animation';
import { Separator } from '../ui/separator';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Slider } from '../ui/slider';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Rnd } from 'react-rnd';

const imageStyles = [
  { value: 'photorealistic', label: 'Photorealiste' },
  { value: 'cinematic', label: 'Cinématographique' },
  { value: 'anime', label: 'Anime' },
  { value: 'watercolor', label: 'Aquarelle' },
  { value: 'illustration', label: 'Illustration' },
  { value: '3d-render', label: 'Rendu 3D' },
  { value: 'pixel-art', label: 'Pixel Art' },
];

type Tool = 'select' | 'generate' | 'brush' | 'eraser' | 'move' | 'import';
type Layer = {
    id: string;
    name: string;
    type: 'drawing' | 'image';
    visible: boolean;
    drawingElement?: HTMLCanvasElement;
    imageSrc?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
};


function ToolButton({ icon: Icon, label, isActive, onClick, isDisabled = false }: { icon: React.ElementType, label: string, isActive?: boolean, onClick?: () => void, isDisabled?: boolean }) {
    return (
        <Button variant={isActive ? "secondary" : "ghost"} size="icon" className="w-14 h-14 flex flex-col gap-1 h-auto py-2" disabled={isDisabled} onClick={onClick}>
            <Icon className="w-5 h-5" />
            <span className="text-[10px]">{label}</span>
        </Button>
    )
}

function PropertiesPanel({ tool, prompt, setPrompt, style, setStyle, isLoading, handleGenerate, brushColor, setBrushColor, brushSize, setBrushSize }: {
    tool: Tool,
    prompt: string, setPrompt: (s: string) => void,
    style: string, setStyle: (s: string) => void,
    isLoading: boolean, handleGenerate: () => void,
    brushColor: string, setBrushColor: (c: string) => void,
    brushSize: number, setBrushSize: (s: number) => void
}) {
    const colors = ['#ffffff', '#000000', '#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];
    
    return (
        <div className="flex-1 flex flex-col space-y-4 overflow-y-auto no-scrollbar">
            <AnimatePresence mode="wait">
                <motion.div
                    key={tool}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="h-full flex flex-col space-y-4"
                >
                    {tool === 'generate' && (
                        <>
                            <div className="space-y-2">
                                <Label htmlFor="prompt-input">Description de l'image</Label>
                                <Textarea id="prompt-input" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ex: Un portrait d'astronaute..." rows={6} className="bg-white/5 dark:bg-black/20 text-base" disabled={isLoading}/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="style-select">Style</Label>
                                <Select value={style} onValueChange={setStyle} disabled={isLoading}>
                                    <SelectTrigger id="style-select" className="w-full bg-white/5 dark:bg-black/20"><SelectValue placeholder="Choisir un style" /></SelectTrigger>
                                    <SelectContent className="glass-card">{imageStyles.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
                                </Select>
                            </div>
                             <Button onClick={handleGenerate} disabled={isLoading || !prompt} className="w-full !mt-auto"><Sparkles className="mr-2 h-4 w-4" />{isLoading ? 'Génération...' : 'Générer'}</Button>
                        </>
                    )}

                    {(tool === 'brush' || tool === 'eraser') && (
                        <>
                             <div className="space-y-2">
                                <Label>Couleur</Label>
                                <div className="grid grid-cols-4 gap-2">
                                    {colors.map(color => (<button key={color} onClick={() => setBrushColor(color)} className="h-10 w-full rounded-md border-2" style={{ backgroundColor: color, borderColor: brushColor === color ? 'hsl(var(--primary))' : 'transparent' }} disabled={tool === 'eraser'}/>))}
                                    <input type="color" value={brushColor} onChange={e => setBrushColor(e.target.value)} className="h-10 w-full rounded-md cursor-pointer bg-transparent border-none" disabled={tool === 'eraser'} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Taille: {brushSize}px</Label>
                                <Slider value={[brushSize]} onValueChange={([val]) => setBrushSize(val)} min={1} max={50} step={1} />
                            </div>
                             {tool === 'eraser' && <div className="text-xs text-muted-foreground p-2 bg-yellow-500/10 rounded-md border border-yellow-500/20">La gomme est active.</div>}
                        </>
                    )}

                    {tool !== 'generate' && tool !== 'brush' && tool !== 'eraser' && (
                        <div className="text-sm text-muted-foreground text-center p-8 flex-1 flex items-center justify-center">Sélectionnez un outil pour voir ses options.</div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

function LayersPanel({ layers, setLayers, activeLayerId, setActiveLayerId }: {
    layers: Layer[],
    setLayers: React.Dispatch<React.SetStateAction<Layer[]>>,
    activeLayerId: string | null,
    setActiveLayerId: (id: string | null) => void,
}) {
    const dragItem = useRef<string | null>(null);
    const dragOverItem = useRef<string | null>(null);
    
    const addLayer = () => {
        const newCanvas = document.createElement('canvas');
        newCanvas.width = 1024;
        newCanvas.height = 1024;
        const newLayer: Layer = {
            id: `layer-${Date.now()}`,
            name: `Calque de dessin ${layers.filter(l => l.type === 'drawing').length + 1}`,
            type: 'drawing',
            visible: true,
            drawingElement: newCanvas,
            x: 0, y: 0, width: 1024, height: 1024, rotation: 0,
        };
        setLayers(prev => [newLayer, ...prev]);
        setActiveLayerId(newLayer.id);
    };

    const deleteLayer = (id: string) => {
        setLayers(prev => prev.filter(l => l.id !== id));
        if (activeLayerId === id) {
            setActiveLayerId(layers.length > 1 ? layers.find(l => l.id !== id)!.id : null);
        }
    };
    
    const toggleVisibility = (id: string) => {
        setLayers(prev => prev.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
    }

    const handleDrop = () => {
        if (!dragItem.current || !dragOverItem.current || dragItem.current === dragOverItem.current) return;

        setLayers(prevLayers => {
            const dragItemIndex = prevLayers.findIndex(l => l.id === dragItem.current);
            const dragOverItemIndex = prevLayers.findIndex(l => l.id === dragOverItem.current);

            const newLayers = [...prevLayers];
            const [draggedItem] = newLayers.splice(dragItemIndex, 1);
            newLayers.splice(dragOverItemIndex, 0, draggedItem);
            
            return newLayers;
        });

        dragItem.current = null;
        dragOverItem.current = null;
    };


    return (
        <div className="flex-1 flex flex-col space-y-4 overflow-hidden">
             <div className="flex-shrink-0 flex items-center justify-between">
                <h3 className="font-semibold">Calques</h3>
                <Button variant="ghost" size="icon" onClick={addLayer}><Plus className="h-4 w-4"/></Button>
            </div>
            <div className="flex-1 space-y-2 overflow-y-auto no-scrollbar">
                {layers.map(layer => (
                    <div
                        key={layer.id}
                        onClick={() => setActiveLayerId(layer.id)}
                        draggable
                        onDragStart={() => (dragItem.current = layer.id)}
                        onDragEnter={() => (dragOverItem.current = layer.id)}
                        onDragEnd={handleDrop}
                        onDragOver={(e) => e.preventDefault()}
                        className={cn(
                            "group p-2 rounded-lg flex items-center gap-3 cursor-grab border-2",
                            activeLayerId === layer.id ? 'border-primary bg-primary/10' : 'border-transparent hover:bg-white/10',
                            dragOverItem.current === layer.id && 'border-dashed border-primary'
                        )}
                    >
                        <div className="w-12 h-12 rounded-md bg-black/20 flex-shrink-0 border border-white/10 flex items-center justify-center">
                           {layer.type === 'image' && layer.imageSrc ? (
                               <Image src={layer.imageSrc} alt={layer.name} width={48} height={48} className="object-contain" />
                           ) : (
                               <Brush className="w-6 h-6 text-muted-foreground" />
                           )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{layer.name}</p>
                        </div>
                        <div className="flex items-center">
                            <Button variant="ghost" size="icon" onClick={(e) => {e.stopPropagation(); toggleVisibility(layer.id)}} className="h-8 w-8">
                                {layer.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                            </Button>
                            <Button variant="ghost" size="icon" onClick={(e) => {e.stopPropagation(); deleteLayer(layer.id)}} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
                 {layers.length === 0 && (
                    <div className="text-center text-sm text-muted-foreground pt-10">
                        Aucun calque. Commencez par en créer un !
                    </div>
                 )}
            </div>
        </div>
    )
}

export default function ArtBuilder() {
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState('photorealistic');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const [activeTool, setActiveTool] = useState<Tool>('select');
    
    const [layers, setLayers] = useState<Layer[]>([]);
    const [activeLayerId, setActiveLayerId] = useState<string | null>(null);
    const canvasContainerRef = useRef<HTMLDivElement>(null);
    const compositeCanvasRef = useRef<HTMLCanvasElement>(null);
    
    const [isDrawing, setIsDrawing] = useState(false);
    const [brushColor, setBrushColor] = useState('#ffffff');
    const [brushSize, setBrushSize] = useState(5);
    
    const [isSidebarVisible, setSidebarVisible] = useState(true);

    const getActiveCanvasContext = useCallback(() => {
        if (!activeLayerId) return null;
        const layer = layers.find(l => l.id === activeLayerId && l.type === 'drawing');
        return layer?.drawingElement?.getContext('2d') ?? null;
    }, [activeLayerId, layers]);

    const drawComposite = useCallback(() => {
        const canvas = compositeCanvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        [...layers].reverse().forEach(layer => {
            if (!layer.visible) return;

            ctx.save();
            ctx.translate(layer.x + layer.width / 2, layer.y + layer.height / 2);
            ctx.rotate(layer.rotation * Math.PI / 180);
            ctx.translate(-(layer.x + layer.width / 2), -(layer.y + layer.height / 2));
            
            if (layer.type === 'image' && layer.imageSrc) {
                const img = new window.Image();
                img.src = layer.imageSrc;
                if (img.complete) {
                    ctx.drawImage(img, layer.x, layer.y, layer.width, layer.height);
                } else {
                    img.onload = () => drawComposite();
                }
            } else if (layer.type === 'drawing' && layer.drawingElement) {
                ctx.drawImage(layer.drawingElement, 0, 0);
            }
            ctx.restore();
        });
    }, [layers]);

    useEffect(() => {
        drawComposite();
    }, [layers, drawComposite]);

    const getCanvasRelativeCoords = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!canvasContainerRef.current) return { x: 0, y: 0 };
        const rect = canvasContainerRef.current.getBoundingClientRect();
        const scaleX = 1024 / rect.width;
        const scaleY = 1024 / rect.height;
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
        };
    };

    const startDrawing = (e: React.MouseEvent<HTMLDivElement>) => {
        if (activeTool !== 'brush' && activeTool !== 'eraser') return;
        const activeLayer = layers.find(l => l.id === activeLayerId);
        if (!activeLayer || activeLayer.type !== 'drawing') return;
        const ctx = getActiveCanvasContext();
        if (ctx) {
            const { x, y } = getCanvasRelativeCoords(e);
            ctx.globalCompositeOperation = activeTool === 'eraser' ? 'destination-out' : 'source-over';
            ctx.strokeStyle = brushColor;
            ctx.lineWidth = brushSize;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(x, y);
            setIsDrawing(true);
        }
    };

    const finishDrawing = () => {
        if (!isDrawing) return;
        const ctx = getActiveCanvasContext();
        if (ctx) ctx.closePath();
        setIsDrawing(false);
    };

    const draw = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDrawing) return;
        const ctx = getActiveCanvasContext();
        if (ctx) {
            const { x, y } = getCanvasRelativeCoords(e);
            ctx.lineTo(x, y);
            ctx.stroke();
            drawComposite();
        }
    };
    
    const addNewLayer = useCallback((type: 'image' | 'drawing', name: string, data: Partial<Omit<Layer, 'id' | 'name' | 'type' | 'visible'>> = {}): Layer => {
        const defaultSize = 512;
        const newLayer: Layer = {
            id: `layer-${Date.now()}`,
            name,
            type,
            visible: true,
            x: data.x ?? 100,
            y: data.y ?? 100,
            width: data.width ?? defaultSize,
            height: data.height ?? defaultSize,
            rotation: 0,
            ...data
        };

        if (type === 'drawing' && !data.drawingElement) {
            const newCanvas = document.createElement('canvas');
            newCanvas.width = 1024;
            newCanvas.height = 1024;
            newLayer.drawingElement = newCanvas;
        }

        setLayers(prev => [newLayer, ...prev]);
        setActiveLayerId(newLayer.id);
        return newLayer;
    }, []);

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            toast({ variant: 'destructive', description: "Veuillez décrire l'image." });
            return;
        }
        setIsLoading(true);
        try {
            const response = await fetch('/api/content-generator', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contentType: 'image', prompt, style }),
            });
            if (!response.ok) throw new Error((await response.json()).error);
            const data = await response.json();
            if (data.type === 'image' && data.data) {
                addNewLayer('image', `IA: ${prompt.substring(0, 20)}...`, { imageSrc: data.data });
                toast({ title: "Calque d'image généré !" });
            } else throw new Error("Format d'image invalide.");
        } catch (e: any) {
            toast({ variant: 'destructive', title: 'Erreur', description: e.message });
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleDownload = () => {
        drawComposite(); // Ensure canvas is up-to-date
        const canvas = compositeCanvasRef.current;
        if (!canvas) return;
        const url = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = url;
        link.download = `art-xyzz-${Date.now()}.png`;
        link.click();
    };
    
    const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                addNewLayer('image', file.name, { imageSrc: event.target?.result as string });
                toast({ title: 'Image importée comme nouveau calque.' });
            };
            reader.readAsDataURL(file);
        }
        e.target.value = '';
    };

    const updateLayerProps = (id: string, props: Partial<Layer>) => {
        setLayers(layers => layers.map(l => l.id === id ? { ...l, ...props } : l));
    };

    return (
        <div className="w-full h-full flex items-stretch p-4 md:p-8 gap-4">
            <Card className="glass-card flex flex-col items-center p-2 space-y-2">
                <ToolButton icon={MousePointer2} label="Sélection" onClick={() => setActiveTool('select')} isActive={activeTool === 'select'} />
                <ToolButton icon={Wand2} label="Générer" onClick={() => setActiveTool('generate')} isActive={activeTool === 'generate'} />
                <ToolButton icon={ImageIcon} label="Importer" onClick={() => { setActiveTool('import'); document.getElementById('import-image-input')?.click(); }} isActive={activeTool === 'import'} />
                <Separator />
                <ToolButton icon={Brush} label="Pinceau" onClick={() => setActiveTool('brush')} isActive={activeTool === 'brush'} />
                <ToolButton icon={Eraser} label="Gomme" onClick={() => setActiveTool('eraser')} isActive={activeTool === 'eraser'} />
            </Card>

            <div
                ref={canvasContainerRef}
                className="flex-1 flex items-center justify-center bg-black/10 rounded-2xl border border-white/10 overflow-hidden relative"
                onMouseDown={startDrawing}
                onMouseUp={finishDrawing}
                onMouseLeave={finishDrawing}
                onMouseMove={draw}
            >
                {isLoading && (
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-20 flex items-center justify-center">
                        <LoadingState text="Génération de l'image..." />
                    </div>
                )}
                 <canvas ref={compositeCanvasRef} width={1024} height={1024} style={{ display: 'none' }} />

                 <div className="absolute inset-0">
                    {[...layers].reverse().map(layer => {
                        if (!layer.visible) return null;
                        
                        const handleRotate = (rotateAngle: number) => {
                           updateLayerProps(layer.id, { rotation: layer.rotation + rotateAngle });
                        }

                        if (layer.type === 'drawing' && layer.drawingElement) {
                            return (
                                <canvas
                                    key={layer.id}
                                    ref={canvas => {
                                        if (canvas && layer.drawingElement) {
                                            const ctx = canvas.getContext('2d');
                                            ctx?.clearRect(0,0,1024,1024);
                                            ctx?.drawImage(layer.drawingElement, 0, 0);
                                        }
                                    }}
                                    width={1024} height={1024}
                                    className={cn("absolute inset-0 w-full h-full", (activeTool === 'brush' || activeTool === 'eraser') && activeLayerId === layer.id ? 'pointer-events-auto' : 'pointer-events-none')}
                                />
                             )
                        }
                        
                        if (layer.type === 'image' && layer.imageSrc) {
                            return (
                                <Rnd
                                    key={layer.id}
                                    size={{ width: layer.width, height: layer.height }}
                                    position={{ x: layer.x, y: layer.y }}
                                    onDragStart={() => setActiveLayerId(layer.id)}
                                    onDragStop={(e, d) => updateLayerProps(layer.id, { x: d.x, y: d.y })}
                                    onResizeStart={() => setActiveLayerId(layer.id)}
                                    onResizeStop={(e, direction, ref, delta, position) => {
                                        updateLayerProps(layer.id, {
                                            width: parseInt(ref.style.width),
                                            height: parseInt(ref.style.height),
                                            ...position
                                        });
                                    }}
                                    className={cn(
                                        "border-2",
                                        activeLayerId === layer.id && activeTool === 'select' ? "border-primary" : "border-transparent",
                                        activeTool !== 'select' && "pointer-events-none"
                                    )}
                                    style={{ transform: `rotate(${layer.rotation}deg)` }}
                                >
                                    <Image src={layer.imageSrc} alt={layer.name} layout="fill" className="object-contain pointer-events-none" />
                                    {activeLayerId === layer.id && activeTool === 'select' && (
                                        <button onClick={() => handleRotate(15)} className="absolute -top-3 -right-3 h-6 w-6 bg-background rounded-full border border-primary text-primary flex items-center justify-center">
                                            <RotateCw className="h-4 w-4"/>
                                        </button>
                                    )}
                                </Rnd>
                            )
                        }
                        return null;
                    })}
                 </div>
            </div>

            <motion.div
                animate={{ width: isSidebarVisible ? 350 : 0, opacity: isSidebarVisible ? 1 : 0, padding: isSidebarVisible ? '1rem' : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
            >
                <Card className="glass-card w-[350px] h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Studio de Création</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col space-y-4 overflow-hidden">
                        <Tabs defaultValue="tools" className="flex-1 flex flex-col overflow-hidden">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="tools">Outils</TabsTrigger>
                                <TabsTrigger value="layers">Calques</TabsTrigger>
                            </TabsList>
                            <TabsContent value="tools" className="mt-2 flex-1 flex flex-col">
                                 <PropertiesPanel 
                                    tool={activeTool} 
                                    prompt={prompt} setPrompt={setPrompt} 
                                    style={style} setStyle={setStyle}
                                    isLoading={isLoading} handleGenerate={handleGenerate}
                                    brushColor={brushColor} setBrushColor={setBrushColor}
                                    brushSize={brushSize} setBrushSize={setBrushSize}
                                />
                            </TabsContent>
                            <TabsContent value="layers" className="mt-2 flex-1 flex flex-col">
                                 <LayersPanel layers={layers} setLayers={setLayers} activeLayerId={activeLayerId} setActiveLayerId={setActiveLayerId} />
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full" onClick={handleDownload}><Download className="mr-2 h-4 w-4" />Télécharger l'œuvre</Button>
                    </CardFooter>
                </Card>
            </motion.div>
             <input id="import-image-input" type="file" accept="image/*" className="hidden" onChange={handleFileImport} />
        </div>
    );
}
