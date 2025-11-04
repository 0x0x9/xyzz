
'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '../ui/button';
import { Palette, Sun, Moon, Sparkles } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover';
import { Label } from '../ui/label';
import { useUIState } from '@/hooks/use-ui-state';
import { cn } from '@/lib/utils';

const accentColors = [
    { name: 'blue', value: '217 91% 60%' },
    { name: 'purple', value: '262 84% 60%' },
    { name: 'green', value: '142 76% 36%' },
    { name: 'orange', value: '25 95% 53%' },
    { name: 'pink', value: '330 84% 60%' },
];

export default function XosThemeSelector() {
    const { theme, setTheme } = useTheme();
    const { isGlassTheme, setGlassTheme, accentColor, setAccentColor } = useUIState();

    useEffect(() => {
        const root = document.documentElement;
        root.style.setProperty('--accent', accentColor);
    }, [accentColor]);

    const handleThemeChange = (newTheme: 'light' | 'dark' | 'blur') => {
        if (newTheme === 'blur') {
            setTheme('dark');
            setGlassTheme(true);
        } else {
            setTheme(newTheme);
            setGlassTheme(false);
        }
    };
    
    const currentThemeSelection = isGlassTheme ? 'blur' : theme;

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="fixed top-6 right-6 z-30 bg-background/30 backdrop-blur-md rounded-full"
                >
                    <Palette className="h-5 w-5" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 glass-card" align="end">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Thème</Label>
                        <div className="grid grid-cols-3 gap-2">
                            <Button variant={currentThemeSelection === 'light' ? 'default' : 'outline'} onClick={() => handleThemeChange('light')} size="sm" className="flex flex-col h-14"><Sun className="h-4 w-4 mb-1"/>Clair</Button>
                            <Button variant={currentThemeSelection === 'dark' ? 'default' : 'outline'} onClick={() => handleThemeChange('dark')} size="sm" className="flex flex-col h-14"><Moon className="h-4 w-4 mb-1"/>Sombre</Button>
                            <Button variant={currentThemeSelection === 'blur' ? 'default' : 'outline'} onClick={() => handleThemeChange('blur')} size="sm" className="flex flex-col h-14"><Sparkles className="h-4 w-4 mb-1"/>Blur</Button>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label>Couleur d'accent</Label>
                        <div className="flex flex-wrap gap-2">
                            {accentColors.map(color => (
                                <button
                                    key={color.name}
                                    className={cn(
                                        "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                                        accentColor === color.value ? 'border-foreground' : 'border-transparent'
                                    )}
                                    style={{ backgroundColor: `hsl(${color.value})`}}
                                    onClick={() => setAccentColor(color.value)}
                                    aria-label={`Set accent color to ${color.name}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
}
