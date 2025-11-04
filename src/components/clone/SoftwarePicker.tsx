
'use client';
import { useState, useMemo } from 'react';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Monitor, Code2, Video } from 'lucide-react';
import { usePersona } from '@/stores/persona';

const SUGGESTIONS = [
  { label: 'Visual Studio Code', slug: 'vscode', icon: Code2 },
  { label: 'Adobe Premiere Pro', slug: 'premiere', icon: Video },
  { label: 'Figma', slug: 'figma', icon: Monitor },
  { label: 'Blender', slug: 'blender', icon: Monitor },
  { label: 'After Effects', slug: 'after-effects', icon: Video },
];

export function SoftwarePicker() {
  const { softwares, addSoftware, removeSoftware, setCurrentSoftware, currentSoftware, setSoftwareIntegration } = usePersona();
  const [open, setOpen] = useState(false);
  const picked = useMemo(() => new Set(softwares.map(s => s.slug)), [softwares]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {softwares.map(s => (
          <Badge key={s.slug} variant={currentSoftware===s.slug ? 'default' : 'secondary'} className="gap-2">
            <span className="cursor-pointer" onClick={()=> setCurrentSoftware(s.slug)}>{s.name}</span>
            <button className="ml-1 opacity-60 hover:opacity-100" onClick={()=> removeSoftware(s.slug)} aria-label={`Retirer ${s.name}`}>
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm"><Plus className="h-4 w-4 mr-2" />Ajouter un logiciel</Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-80">
          <Command shouldFilter>
            <CommandInput placeholder="Rechercher ou taper un nom…" />
            <CommandList>
              <CommandEmpty>Aucune suggestion. Appuyez Entrée pour ajouter.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                {SUGGESTIONS.map(s => {
                  const Icon = s.icon;
                  const disabled = picked.has(s.slug);
                  return (
                    <CommandItem
                      key={s.slug}
                      disabled={disabled}
                      onSelect={() => { addSoftware(s.label); setOpen(false); }}
                    >
                      <Icon className="h-4 w-4 mr-2" /> {s.label}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* Intégration par logiciel (basique, extensible) */}
      {softwares.map(s => (
        <div key={s.slug} className="flex items-center justify-between rounded-lg border border-border/50 p-3 bg-background/30">
          <div className="text-sm">
            <div className="font-medium">{s.name}</div>
            <div className="opacity-60 text-xs">Intégration : {s.integration}</div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant={s.integration==='none' ? 'default':'ghost'} onClick={()=>setSoftwareIntegration(s.slug,'none')}>Aucune</Button>
            <Button size="sm" variant={s.integration==='extension' ? 'default':'ghost'} onClick={()=>setSoftwareIntegration(s.slug,'extension')}>Extension</Button>
            <Button size="sm" variant={s.integration==='plugin' ? 'default':'ghost'} onClick={()=>setSoftwareIntegration(s.slug,'plugin')}>Plugin</Button>
          </div>
        </div>
      ))}
    </div>
  );
}
