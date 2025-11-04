export type Lesson = {
  id: string;
  title: string;
  duration: number; // in minutes
  type: 'video' | 'lab' | 'quiz';
  description: string;
  lab?: {
    steps: {
      instruction: string;
      action?: {
        app: string;
        prompt?: string;
      }
    }[];
    assistant: boolean;
  }
};

export type Module = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type LearningTrack = {
  slug: string;
  title:string;
  description: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  category: 'design' | 'dev' | 'video' | 'audio' | 'strategy';
  duration: string; // e.g. "3 heures"
  modules: Module[];
};

export const learningTracks: LearningTrack[] = [
  {
    slug: "initiation-design-ia",
    title: "Initiation au Design avec l'IA",
    description: "Apprenez à utiliser (X)image et (X)palette pour créer des identités visuelles percutantes.",
    level: "Débutant",
    category: "design",
    duration: "2 heures",
    modules: [
      {
        id: "m1",
        title: "Introduction aux concepts de l'IA créative",
        lessons: [
          { id: "l1-1", title: "Qu'est-ce que l'IA générative ?", type: "video", duration: 10, description: "Comprendre les bases des modèles d'IA." },
          { id: "l1-2", title: "Votre premier prompt avec (X)image", type: "lab", duration: 15, description: "Générez votre première image.", lab: { steps: [{ instruction: "Générez une image d'un 'chat astronaute style pop-art'", action: { app: 'image', prompt: 'Pop-art astronaut cat' } }], assistant: true } },
        ]
      },
      {
        id: "m2",
        title: "Créer une palette de couleurs",
        lessons: [
          { id: "l2-1", title: "Les bases de l'harmonie des couleurs", type: "video", duration: 15, description: "Principes de colorimétrie." },
          { id: "l2-2", title: "Lab : Palette pour une marque de café", type: "lab", duration: 20, description: "Utilisez (X)palette pour définir une identité visuelle.", lab: { steps: [{ instruction: "Générez une palette sur le thème 'café artisanal, chaleureux et moderne'", action: { app: 'palette', prompt: 'Artisanal coffee, warm and modern' } }], assistant: true } },
        ]
      }
    ]
  },
  {
    slug: "developpement-web-ia",
    title: "Développement Web avec l'IA",
    description: "Passez de l'idée à l'application React fonctionnelle en un temps record en combinant (X)frame et (X)code.",
    level: "Intermédiaire",
    category: "dev",
    duration: "1h 30min",
    modules: [
        { id: "dw-m1", title: "Génération d'Interface avec (X)frame", lessons: [
            { id: "dw-l1", title: "De la Description au Composant", type: "video", duration: 10, description: "Apprenez à rédiger des prompts efficaces pour (X)frame."},
            { id: "dw-l2", title: "Lab : Créer une To-Do List", type: "lab", duration: 20, description: "Générez une interface de To-Do list non fonctionnelle.", lab: { steps: [{ instruction: "Utilisez (X)frame pour générer une interface de 'To-Do list' avec un champ de saisie, un bouton 'Ajouter', et une liste pour les tâches.", action: { app: 'frame', prompt: "Crée une interface de 'To-Do list' avec un champ de saisie, un bouton 'Ajouter', et une liste pour les tâches. Utilise les composants shadcn/ui." }}], assistant: true}},
        ]},
        { id: "dw-m2", title: "Logique Applicative avec (X).alpha", lessons: [
            { id: "dw-l3", title: "Ouvrir et Analyser le Code", type: "video", duration: 15, description: "Comment importer le code de (X)frame dans l'éditeur (X).alpha et comprendre sa structure."},
            { id: "dw-l4", title: "Lab : Rendre la To-Do List Interactive", type: "lab", duration: 25, description: "Utilisez l'IA de (X).alpha pour ajouter la logique de gestion d'état.", lab: { steps: [{ instruction: "Ouvrez le code précédent dans (X).alpha.", action: { app: 'editor'}}, { instruction: "Sélectionnez tout le code et utilisez l'IA avec le prompt : 'Rends ce composant fonctionnel. Gère l'ajout et la suppression de tâches avec useState.'"}], assistant: true}},
            { id: "dw-l5", title: "Quiz : Bonnes pratiques React", type: "quiz", duration: 10, description: "Validez vos connaissances sur les hooks et la gestion d'état."}
        ]}
    ]
  },
  {
    slug: "production-audio-intelligente",
    title: "Production Audio Intelligente",
    description: "Créez une bande-son et des bruitages pour un projet en utilisant (X)muse et (X)sound.",
    level: "Débutant",
    category: "audio",
    duration: "1 heure",
    modules: [
      { id: "pa-m1", title: "Trouver son Identité Sonore", lessons: [
        { id: "pa-l1", title: "Lab : Définir une direction artistique", type: "lab", duration: 15, description: "Utilisez (X)muse pour trouver le style musical de votre projet.", lab: { steps: [{ instruction: "Dans (X)muse, décrivez un projet de vidéo sur l'exploration spatiale avec une ambiance 'planante et mystérieuse' et un tempo 'lent'.", action: { app: 'muse' }}], assistant: true } },
        { id: "pa-l2", title: "Analyser les suggestions de (X)muse", type: "video", duration: 10, description: "Comment interpréter les artistes et morceaux suggérés pour guider votre création." }
      ]},
      { id: "pa-m2", title: "Création de Bruitages sur Mesure", lessons: [
        { id: "pa-l3", title: "Lab : Générer des effets sonores", type: "lab", duration: 20, description: "Utilisez (X)sound pour créer les bruitages de votre projet.", lab: { steps: [
          { instruction: "Générez le son du 'vent sur une planète désertique'.", action: { app: 'sound', prompt: 'Le son du vent sur une planète désertique' } },
          { instruction: "Générez le 'bip de communication d'un robot'.", action: { app: 'sound', prompt: 'Bip de communication court et interrogatif d\'un robot' } }
        ], assistant: true } },
        { id: "pa-l4", title: "Intégrer vos sons", type: "video", duration: 5, description: "Comment exporter vos sons et les utiliser dans votre logiciel de montage." }
      ]}
    ]
  }
];
