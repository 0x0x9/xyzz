
'use client';

import React, { useState, useMemo } from 'react';
import { products, type Product } from '@/lib/products';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Cpu, HardDrive, MemoryStick, CircuitBoard, X } from 'lucide-react';
import Image from 'next/image';

const hardwareProducts = products.filter(p => p.category === 'Matériel');

const SpecRow = ({ icon, label, value }: { icon: React.ElementType, label: string, value: string }) => (
    <div className="flex items-start gap-3 py-3 border-b border-border/50">
        <div className="p-2 bg-accent/10 rounded-md mt-1">
            {React.createElement(icon, { className: "h-5 w-5 text-primary" })}
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="font-semibold">{value}</p>
        </div>
    </div>
);

const ProductCompareCard = ({ product, onRemove, isCurrent }: {
    product: Product;
    onRemove?: () => void;
    isCurrent?: boolean;
}) => (
    <Card className={cn("glass-card flex flex-col transition-all duration-300 hover:border-primary/50", isCurrent ? "border-primary/50" : "")}>
        <CardHeader className="relative p-4">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-2 bg-black/10">
                <Image src={product.images[0]} alt={product.name} fill className="object-contain p-4" />
            </div>
            <h3 className="font-bold text-xl leading-tight">{product.name}</h3>
            <p className="text-sm text-muted-foreground">{product.tagline}</p>
            {!isCurrent && onRemove && (
                <button
                    onClick={onRemove}
                    className="absolute top-2 right-2 w-7 h-7 bg-background/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-border hover:bg-red-500/20 hover:text-red-400"
                >
                    <X className="w-4 h-4"/>
                </button>
            )}
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow flex flex-col">
            <div className="text-2xl font-bold mb-4">{product.price.toLocaleString('fr-FR')}€</div>
            <div className="space-y-1 flex-grow">
              <SpecRow icon={Cpu} label="Processeur" value={product.specs?.['Processeur'] ?? 'N/A'} />
              <SpecRow icon={CircuitBoard} label="Carte Graphique" value={product.specs?.['GPU'] ?? 'N/A'} />
              <SpecRow icon={MemoryStick} label="Mémoire" value={product.specs?.['Mémoire'] ?? 'N/A'} />
              <SpecRow icon={HardDrive} label="Stockage" value={product.specs?.['Stockage'] ?? 'N/A'} />
            </div>
        </CardContent>
    </Card>
);


const AddComparatorCard = ({ currentProductId, onSelect, selectedIds }: {
    currentProductId: number;
    onSelect: (id: number) => void;
    selectedIds: number[];
}) => {
    const availableProducts = useMemo(() => 
        hardwareProducts.filter(p => p.id !== currentProductId && !selectedIds.includes(p.id)),
        [currentProductId, selectedIds]
    );

    return (
        <div className="glass-card rounded-2xl flex flex-col items-center justify-center p-8 h-full">
            <h3 className="text-xl font-semibold mb-2">Comparer</h3>
            <p className="text-muted-foreground mb-6 text-center">Sélectionnez une autre machine pour la comparer côte à côte.</p>
            <Select onValueChange={(val) => onSelect(Number(val))}>
                <SelectTrigger className="w-[220px]">
                    <SelectValue placeholder="Choisir une machine..." />
                </SelectTrigger>
                <SelectContent>
                    {availableProducts.map(p => (
                        <SelectItem key={p.id} value={p.id.toString()}>
                            {p.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
};

export const ComparisonSection = ({ product }: { product: Product }) => {
    const [selectedIds, setSelectedIds] = useState<number[]>([]);

    const handleSelect = (id: number) => {
        if (selectedIds.length < 2) {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const handleRemove = (idToRemove: number) => {
        setSelectedIds(selectedIds.filter(id => id !== idToRemove));
    };
    
    const selectedProducts = useMemo(() =>
        hardwareProducts.filter(p => selectedIds.includes(p.id)), 
    [selectedIds]);

    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                        Comparer la gamme
                    </h2>
                    <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Voyez comment {product.name} se positionne par rapport à nos autres stations de travail.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    <ProductCompareCard product={product} isCurrent />

                    {selectedProducts.map(p => (
                        <ProductCompareCard key={p.id} product={p} onRemove={() => handleRemove(p.id)} />
                    ))}

                    {selectedIds.length < 2 && (
                         <AddComparatorCard 
                            currentProductId={product.id}
                            onSelect={handleSelect}
                            selectedIds={selectedIds}
                         />
                    )}
                </div>
            </div>
        </section>
    );
};
