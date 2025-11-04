
'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Cpu, CircuitBoard, MemoryStick, HardDrive, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '@/lib/products';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type Option = {
    name: string;
    detail?: string;
    priceModifier: number;
};

type ComponentType = 'cpu' | 'gpu' | 'ram' | 'storage';

export const optionsMap: Record<string, Record<ComponentType, Option[]>> = {
  'alpha': {
    cpu: [
        { name: 'Intel Core i7', priceModifier: 0 },
        { name: 'Intel Core i9', priceModifier: 300 },
    ],
    gpu: [
        { name: '(X)bridge AMD (16 Go de VRAM)', priceModifier: 0 },
        { name: 'Technologie (X)bridge (AMD) 32Go VRAM', priceModifier: 400 },
    ],
    ram: [
        { name: '64 Go (ext. 128 Go)', priceModifier: 0 },
        { name: '128 Go', priceModifier: 350 },
    ],
    storage: [
        { name: '10 To (2 To SSD NVMe + 8 To HDD)', priceModifier: 0 },
        { name: '20TB Stockage Ultra', detail: '4TB SSD + 16TB HDD', priceModifier: 450 },
    ],
  },
  'omega': {
     cpu: [
        { name: 'Intel Core i5', priceModifier: 0 },
        { name: 'Intel Core i7', priceModifier: 250 },
    ],
    gpu: [
        { name: '(X)bridge AMD (8 Go de VRAM)', priceModifier: 0 },
        { name: 'NVIDIA RTX 4070 Ti Super', priceModifier: 400 },
    ],
    ram: [
        { name: '32 Go (ext. 64 Go)', priceModifier: 0 },
        { name: '64 Go', priceModifier: 200 },
    ],
    storage: [
        { name: '5 To (1 To SSD + 4 To HDD)', priceModifier: 0 },
        { name: '10 To (2 To SSD + 8 To HDD)', priceModifier: 250 },
    ],
  },
   'fi': {
    cpu: [
        { name: 'Intel Core i9-14900K', priceModifier: 0 },
        { name: 'AMD Ryzen 9 7950X', priceModifier: 150 },
    ],
    gpu: [
        { name: '(X)bridge AMD (24 Go de VRAM)', priceModifier: 0 },
        { name: 'NVIDIA RTX 5080 (16Go VRAM)', priceModifier: -200 },
        { name: 'NVIDIA RTX 5090 (24Go VRAM)', priceModifier: 500 },
        { name: 'Technologie (X)bridge (AMD) 32Go VRAM', priceModifier: 300 },
    ],
    ram: [
        { name: '96 Go', priceModifier: 0 },
        { name: '128 Go', priceModifier: 250 },
        { name: '192 Go', priceModifier: 600 },
    ],
    storage: [
        { name: '20 To (8 To SSD NVMe Gen4 + 12 To HDD)', priceModifier: 0 },
        { name: '40 To (16 To SSD + 24 To HDD)', priceModifier: 800 },
    ],
  },
};

const componentInfo: Record<ComponentType, { title: string; icon: React.ElementType }> = {
    cpu: { title: "Processeur", icon: Cpu },
    gpu: { title: "Carte Graphique", icon: CircuitBoard },
    ram: { title: "Mémoire", icon: MemoryStick },
    storage: { title: "Stockage", icon: HardDrive },
}

export type Configuration = {
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
};

export const getDefaultConfig = (product: Product): Configuration | null => {
    const productKey = product.name.toLowerCase().includes('fi') ? 'fi' 
                     : product.name.toLowerCase().includes('alpha') ? 'alpha' 
                     : product.name.toLowerCase().includes('omega') ? 'omega' 
                     : null;

    if (!productKey) return null;
    
    const options = optionsMap[productKey];
    if (!options) return null;
    
    return {
        cpu: options.cpu[0].name,
        gpu: options.gpu[0].name,
        ram: options.ram[0].name,
        storage: options.storage[0].name,
    };
};

interface PCConfiguratorProps {
    product: Product;
    onConfigChange: (config: Configuration, newPrice: number) => void;
    initialConfig?: Configuration | null;
}

const ConfiguratorSection = ({ type, title, icon: Icon, options, selected, onSelect }: {
    type: ComponentType,
    title: string,
    icon: React.ElementType,
    options: Option[],
    selected: string,
    onSelect: (type: ComponentType, value: string) => void
}) => {
    return (
        <AccordionItem value={type} className="glass-card mb-4 rounded-2xl border-border/50 overflow-hidden">
            <AccordionTrigger className="p-4 hover:no-underline">
                <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-left">{title}</h3>
                </div>
            </AccordionTrigger>
            <AccordionContent className="p-4 pt-0">
                <div className="grid grid-cols-1 gap-2">
                    {options.map(option => {
                        const isSelected = option.name === selected;
                        return (
                            <button
                                key={option.name}
                                type="button"
                                onClick={() => onSelect(type, option.name)}
                                className={cn(
                                    "relative w-full text-left p-3 rounded-lg border-2 transition-all duration-200",
                                    isSelected
                                        ? "border-primary bg-primary/10 ring-2 ring-primary/50"
                                        : "border-transparent bg-background/50 hover:border-primary/50"
                                )}
                            >
                                {isSelected && (
                                    <CheckCircle className="h-5 w-5 text-primary absolute top-2 right-2" />
                                )}
                                <p className="font-medium text-sm">{option.name}</p>
                                {option.detail && <p className="text-xs text-muted-foreground">{option.detail}</p>}
                                <p className="text-xs text-muted-foreground mt-1">
                                    {option.priceModifier > 0 ? `+${option.priceModifier.toFixed(2)}€` : option.priceModifier < 0 ? `${option.priceModifier.toFixed(2)}€` : 'Inclus'}
                                </p>
                            </button>
                        )
                    })}
                </div>
            </AccordionContent>
        </AccordionItem>
    );
};

export function PCConfigurator({ product, onConfigChange, initialConfig }: PCConfiguratorProps) {
    const productKey = product.name.toLowerCase().includes('fi') ? 'fi' 
                     : product.name.toLowerCase().includes('alpha') ? 'alpha' 
                     : product.name.toLowerCase().includes('omega') ? 'omega' 
                     : null;

    if (!productKey) {
        return null;
    }
    const options = optionsMap[productKey];

    const [config, setConfig] = useState<Configuration>(initialConfig || getDefaultConfig(product)!);
    
    useEffect(() => {
        if(initialConfig) {
            setConfig(initialConfig);
        }
    }, [initialConfig]);

    useEffect(() => {
        const cpuPrice = options.cpu.find(o => o.name === config.cpu)?.priceModifier ?? 0;
        const gpuPrice = options.gpu.find(o => o.name === config.gpu)?.priceModifier ?? 0;
        const ramPrice = options.ram.find(o => o.name === config.ram)?.priceModifier ?? 0;
        const storagePrice = options.storage.find(o => o.name === config.storage)?.priceModifier ?? 0;

        const newPrice = product.price + cpuPrice + gpuPrice + ramPrice + storagePrice;
        onConfigChange(config, newPrice);
    }, [config, product.price, onConfigChange, options]);

    const handleSelection = (type: ComponentType, value: string) => {
        setConfig(prevConfig => ({
            ...prevConfig,
            [type]: value,
        }));
    };

    return (
        <div className="space-y-8">
            <motion.div
                className="text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl font-bold tracking-tight">Configurez votre Workstation</h2>
                <p className="text-muted-foreground mt-2 text-md">Personnalisez chaque composant pour créer la machine qui correspond parfaitement à vos ambitions.</p>
            </motion.div>
             <Accordion type="single" collapsible defaultValue="cpu" className="w-full space-y-4">
                {(Object.keys(options) as ComponentType[]).map((type) => (
                    <ConfiguratorSection
                        key={type}
                        type={type}
                        title={componentInfo[type].title}
                        icon={componentInfo[type].icon}
                        options={options[type]}
                        selected={config[type]}
                        onSelect={handleSelection}
                    />
                ))}
            </Accordion>
        </div>
    );
}
