
'use client';

import * as React from 'react';
import { Moon, Sparkles, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';
import { useUIState } from '@/hooks/use-ui-state';
import { useIsClient } from '@/hooks/use-is-client';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './ui/tooltip';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { isGlassTheme, setGlassTheme } = useUIState();
  const isClient = useIsClient();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  if (!isClient) {
    return (
        <Button variant="glass" size="icon" disabled>
            <Sun className="h-[1.2rem] w-[1.2rem]" />
        </Button>
    )
  }

  return (
    <TooltipProvider>
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
              <Button variant="glass" size="icon" onClick={toggleTheme}>
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
          </TooltipTrigger>
          <TooltipContent className="glass-card">
              <p>Changer de thème (Clair/Sombre)</p>
          </TooltipContent>
        </Tooltip>
        
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
                variant="glass" 
                size="icon" 
                onClick={() => setGlassTheme(!isGlassTheme)}
                data-state={isGlassTheme ? 'on' : 'off'}
                className="data-[state=on]:text-primary data-[state=on]:border-primary/50"
            >
              <Sparkles className="h-[1.2rem] w-[1.2rem]" />
              <span className="sr-only">Toggle blur effect</span>
            </Button>
          </TooltipTrigger>
           <TooltipContent className="glass-card">
              <p>Activer/Désactiver l'effet de transparence</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
