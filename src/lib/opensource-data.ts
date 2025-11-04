
import { Layers, Bot, Book, Component } from 'lucide-react';

export type OpenSourceProject = {
  slug: string;
  name: string;
  description: string;
  stars: string;
  lang: string;
  icon: React.ElementType;
  longDescription: string;
  features: string[];
  repoUrl: string;
  docsUrl: string;
};

export const openSourceProjects: OpenSourceProject[] = [
  {
    slug: 'xos-kernel',
    name: 'xos/kernel',
    description: 'Le noyau de bas niveau de (X)OS qui gère la virtualisation des OS.',
    stars: '12.k',
    lang: 'Rust',
    icon: Layers,
    longDescription: "Le cœur de (X)yzz. Le noyau xos/kernel est une pièce de technologie ambitieuse écrite en Rust, conçue pour la performance et la sécurité. Il gère la virtualisation matérielle assistée pour faire fonctionner plusieurs systèmes d'exploitation simultanément avec un overhead minimal. Il est responsable de l'allocation des ressources (CPU, mémoire), de la gestion des E/S et de la communication inter-OS via notre bus à haute vitesse.",
    features: [
      "Micro-noyau avec une surface d'attaque minimale.",
      "Support pour l'imbrication de virtualiseurs (Nested Virtualization).",
      "Allocation de ressources GPU physiques à des OS invités.",
      "API de bas niveau pour la communication inter-OS.",
    ],
    repoUrl: 'https://github.com/xyzz-ai/xos-kernel',
    docsUrl: '#',
  },
  {
    slug: 'oria-sdk',
    name: 'oria/sdk',
    description: "Le kit de développement pour intégrer Oria dans vos propres applications.",
    stars: '8.7k',
    lang: 'TypeScript',
    icon: Bot,
    longDescription: "L'Oria SDK fournit tout ce dont vous avez besoin pour intégrer l'intelligence d'Oria dans vos propres applications, qu'elles fassent partie ou non de l'écosystème (X)yzz. Le SDK gère l'authentification, la gestion du contexte, l'appel d'outils (function calling) et le streaming des réponses pour une expérience conversationnelle fluide.",
    features: [
      "Bibliothèque cliente légère pour le web et Node.js.",
      "Gestion automatique du contexte de la conversation.",
      "Hooks React pour une intégration facile dans les interfaces utilisateur.",
      "Système de plugins pour définir des outils personnalisés.",
    ],
    repoUrl: 'https://github.com/xyzz-ai/oria-sdk',
    docsUrl: '#',
  },
  {
    slug: 'api-docs',
    name: 'api-docs',
    description: 'Documentation et spécifications de l\'API (X)yzz.',
    stars: '4.2k',
    lang: 'Markdown',
    icon: Book,
    longDescription: "Ce dépôt contient la documentation complète et les spécifications OpenAPI pour l'ensemble des services de l'écosystème (X)yzz. Que vous souhaitiez interagir avec (X)cloud, soumettre une tâche à un outil IA ou gérer votre compte, c'est la source de vérité. Nous encourageons la communauté à proposer des améliorations, des exemples et des corrections.",
    features: [
      "Spécifications OpenAPI 3.1 pour chaque service.",
      "Exemples de code dans plusieurs langages (générés automatiquement).",
      "Guides détaillés sur l'authentification et la gestion des erreurs.",
      "Processus de contribution clair pour les mises à jour.",
    ],
    repoUrl: 'https://github.com/xyzz-ai/api-docs',
    docsUrl: '#',
  },
  {
    slug: 'pulse-components',
    name: 'pulse/components',
    description: 'La bibliothèque de composants open-source utilisée par Pulse.',
    stars: '2.1k',
    lang: 'TypeScript',
    icon: Component,
    longDescription: "Pulse Components est une collection de composants React, stylisés avec Tailwind CSS et construits sur Radix UI, conçus pour la création d'applications de productivité modernes. Ils sont accessibles, personnalisables et performants. Ce dépôt contient les composants que nous utilisons pour construire notre propre interface Pulse.",
    features: [
      "Accessibilité (WAI-ARIA) au cœur de chaque composant.",
      "Typage TypeScript strict.",
      "Personnalisable via des variables CSS.",
      "Indépendant de tout framework (bien que conçu pour React).",
    ],
    repoUrl: 'https://github.com/xyzz-ai/pulse-components',
    docsUrl: '#',
  },
];
