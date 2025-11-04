
'use client';

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Layers } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function XOSInfoModal({
    selectedOS,
    onOsSelect,
  }: {
    selectedOS?: string;
    onOsSelect: (os: string) => void;
  }) {
    const [api, setApi] = useState<CarouselApi>()
    const [current, setCurrent] = useState(0)
  
    useEffect(() => {
      if (!api) return;
      setCurrent(api.selectedScrollSnap())
      api.on("select", () => setCurrent(api.selectedScrollSnap()))
    }, [api])
  
    const osOptions = [
      { id: '(X)OS', name: '(X)OS', description: "L'expérience unifiée recommandée, fusionnant la puissance de plusieurs systèmes pour une créativité sans limites.", videoId: 'SqJGQ25sc8Q' },
      { id: 'Windows 11 Pro', name: 'Windows 11 Pro', description: "Démarrez nativement sur Windows pour une compatibilité maximale avec vos logiciels professionnels et jeux.", videoId: null },
      { id: 'Linux Studio', name: 'Linux Studio', description: "Un environnement optimisé pour le développement, le rendu 3D et les tâches de calcul intensif.", videoId: null },
      { id: 'macOS (pré-installé)', name: 'macOS', description: "Accédez à l'écosystème Apple via notre technologie de virtualisation Mac Bridge, idéale pour les tests et la compatibilité.", videoId: null },
    ];
  
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full h-14 text-lg">
             <Layers className="mr-2 h-5 w-5" />
             {selectedOS || 'Choisir le Système d\'Exploitation'}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-3xl w-[90vw] p-0 glass-card">
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
              {osOptions.map((os, index) => (
                <CarouselItem key={index}>
                  <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                      <div className="relative aspect-video rounded-lg overflow-hidden bg-black/20 border border-white/10">
                        {os.videoId ? (
                            <iframe
                                className="w-full h-full"
                                src={`https://www.youtube.com/embed/${os.videoId}?autoplay=1&mute=1&loop=1&playlist=${os.videoId}&controls=0&showinfo=0`}
                                frameBorder="0"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                            ></iframe>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground">{os.name}</div>
                        )}
                      </div>
                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold">{os.name}</h3>
                        <p className="text-muted-foreground">{os.description}</p>
                        <DialogTrigger asChild>
                            <Button className="w-full" onClick={() => onOsSelect(os.id)}>
                                Sélectionner {os.name}
                            </Button>
                        </DialogTrigger>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
                <CarouselPrevious />
                <div className="flex w-fit justify-center gap-2">
                    {osOptions.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => api?.scrollTo(i)}
                            className={cn("h-2 w-2 rounded-full transition-all", current === i ? "p-1.5 bg-primary" : "bg-muted-foreground/50")}
                        />
                    ))}
                </div>
                <CarouselNext />
            </div>
          </Carousel>
        </DialogContent>
      </Dialog>
    );
};
