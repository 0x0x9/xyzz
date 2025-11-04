
'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type IntegrationLevel = 'none' | 'extension' | 'plugin';
export type PluginStatus = 'unknown' | 'not_installed' | 'connected' | 'error';

export type SoftwareConfig = {
  name: string;                // nom libre: "Visual Studio Code", "Premiere Pro", "Figma", ...
  slug: string;                // ex: "vscode", "premiere", "figma" (dérivé du nom)
  integration: IntegrationLevel;
  status: PluginStatus;        // handshake/détection
};

type Consents = { clipboard: boolean; extension: boolean; ocr: boolean };

type PersonaState = {
  autopilot: 0|1|2;
  setAutopilot: (v:0|1|2)=>void;

  tone: 'pro' | 'amical' | 'incisif';
  setTone: (t: PersonaState['tone']) => void;

  consents: Consents;
  setConsent: <K extends keyof Consents>(k: K, v: Consents[K]) => void;

  softwares: SoftwareConfig[];                     // ← liste libre
  addSoftware: (name: string) => void;
  removeSoftware: (slug: string) => void;
  setSoftwareIntegration: (slug: string, level: IntegrationLevel) => void;
  setSoftwareStatus: (slug: string, status: PluginStatus) => void;

  currentSoftware: string | null;                  // slug courant, si connu
  setCurrentSoftware: (slug: string | null) => void;

  currentTask: string;
  setCurrentTask: (txt: string) => void;
};

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export const usePersona = create<PersonaState>()(
  persist(
    (set, get) => ({
      autopilot: 1,
      setAutopilot: (v) => set({ autopilot: v }),
      
      tone: 'pro',
      setTone: (t) => set({ tone: t }),

      consents: { clipboard: false, extension: false, ocr: false },
      setConsent: (k, v) => set((s) => ({ consents: { ...s.consents, [k]: v } })),

      softwares: [
        { name: 'Visual Studio Code', slug: 'vscode', integration: 'extension', status: 'unknown' },
        { name: 'Adobe Premiere Pro', slug: 'premiere', integration: 'plugin', status: 'unknown' },
      ],
      addSoftware: (name) => {
        const slug = slugify(name);
        const exists = get().softwares.some((s) => s.slug === slug);
        if (exists) return;
        set((s) => ({
          softwares: [
            ...s.softwares,
            { name, slug, integration: 'none', status: 'unknown' },
          ],
        }));
      },
      removeSoftware: (slug) =>
        set((s) => ({ softwares: s.softwares.filter((x) => x.slug !== slug) })),
      setSoftwareIntegration: (slug, level) =>
        set((s) => ({
          softwares: s.softwares.map((x) =>
            x.slug === slug ? { ...x, integration: level } : x
          ),
        })),
      setSoftwareStatus: (slug, status) =>
        set((s) => ({
          softwares: s.softwares.map((x) =>
            x.slug === slug ? { ...x, status } : x
          ),
        })),

      currentSoftware: null,
      setCurrentSoftware: (slug) => set({ currentSoftware: slug }),

      currentTask: '',
      setCurrentTask: (txt) => set({ currentTask: txt }),
    }),
    { 
      name: 'clone-persona-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
