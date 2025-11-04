# DIRECTIVES TECHNIQUES POUR AGENT IA

**OBJECTIF :** Ce document est le guide de référence obligatoire pour tout agent IA chargé de générer du code pour l'écosystème (X)yzz.ai. Votre mission est de produire du code qui soit **directement intégrable, sans erreur de build, et en parfaite harmonie avec l'identité visuelle et technique du projet.**

---

## 1. STACK TECHNIQUE (NON NÉGOCIABLE)

- **Framework :** Next.js 14+ (avec App Router)
- **Langage :** TypeScript
- **UI :** React (Composants fonctionnels & Hooks)
- **Composants :** shadcn/ui (disponibles dans `@/components/ui`)
- **Styling :** Tailwind CSS
- **Animations :** Framer Motion
- **IA :** Genkit (via Gemini)

**Règle absolue :** N'utilisez aucune autre technologie (pas d'Angular, Vue, Svelte, pas de CSS-in-JS, pas de Bootstrap, etc.).

---

## 2. RÈGLES DE CODAGE & STRUCTURE

### 2.1 Fichiers & Composants
- **Un seul composant par fichier.**
- **Nom de fichier :** en `kebab-case.tsx`.
- **Nom du composant :** en `PascalCase`.
- **Directive `'use client'` :** Ajoutez-la systématiquement pour les composants interactifs. Par défaut, visez les Server Components.
- **Imports :** Utilisez toujours les alias de chemin (`@/components`, `@/lib`, etc.). Ne jamais utiliser de chemins relatifs (`../`).

### 2.2 Qualité du Code
- **Pas de commentaires inutiles.** Le code doit être auto-descriptif.
- **Typage TypeScript strict.**
- **Pas de `console.log`** ou de code de débogage dans la version finale.
- **JSX :** Toujours un seul élément racine par composant.

---

## 3. DESIGN SYSTEM & STYLING (CRUCIAL)

L'identité visuelle est inspirée de **visionOS** : légèreté, profondeur, et "glassmorphism".

### 3.1 Utilisation des Composants
- **Priorité absolue à `shadcn/ui` :** Avant de créer un élément, vérifiez s'il existe dans la bibliothèque (`Button`, `Card`, `Input`, `Dialog`, etc.).
- **Icônes :** Utilisez exclusivement la bibliothèque `lucide-react`. N'inventez pas de noms d'icônes.

### 3.2 Styling avec Tailwind & CSS Variables
- **Styling principal :** Utilisez les classes utilitaires de Tailwind CSS (`p-4`, `flex`, `items-center`, `rounded-lg`, etc.).
- **Couleurs :** **NE JAMAIS** utiliser de couleurs en dur (ex: `bg-blue-500`, `text-red-400`). Toutes les couleurs sont gérées par des variables CSS HSL définies dans `src/app/globals.css`.
    - Utilisez les couleurs sémantiques de Tailwind qui mappent ces variables :
        - `bg-background`, `text-foreground` (pour le fond et le texte principaux)
        - `bg-primary`, `text-primary-foreground` (pour les éléments d'action principaux)
        - `bg-secondary`, `text-secondary-foreground` (pour les éléments secondaires)
        - `bg-accent`, `text-accent-foreground` (pour les éléments d'accentuation)
        - `border-border`, `ring-ring`
- **"Glassmorphism" :** Pour l'effet de verre, utilisez la classe `glass-card` qui combine `backdrop-blur` et des couleurs semi-transparentes définies dans `globals.css`.

### 3.3 Espacement & Rayons
- **Espacement :** Utilisez les classes de `padding` (`p-4`, `p-6`) et `margin` (`m-4`) de Tailwind.
- **Rayons :** Utilisez les variables de rayon : `rounded-lg` pour les cartes et conteneurs (mappe à `--radius`), `rounded-full` pour les boutons circulaires. Voir `tailwind.config.ts`.

---

## 4. GESTION DE L'IA AVEC GENKIT

- **Directive `'use server'` :** Tous les fichiers de flux Genkit dans `src/ai/flows/` doivent commencer par cette directive.
- **Schémas Zod :** Définissez toujours des schémas d'entrée (`InputSchema`) et de sortie (`OutputSchema`) avec `zod` pour typer vos flux.
- **Structure d'un flux :**
    1. Définir le `prompt` avec `ai.definePrompt`.
    2. Définir le `flow` avec `ai.defineFlow`.
    3. Exporter une fonction `async` qui appelle ce flux.

---

## 5. FORMAT DE LIVRAISON

- **Code Complet :** Fournissez toujours le code complet et final du fichier demandé. Pas d'extraits, pas de diffs.
- **Autonome :** Le fichier doit être immédiatement fonctionnel et intégrable, avec tous les imports nécessaires.
- **Pas de Méta-Commentaires :** Ne laissez aucun commentaire expliquant votre code dans le bloc de code lui-même.

En respectant scrupuleusement ces directives, vous garantirez que le code généré est non seulement fonctionnel, mais qu'il s'intègre parfaitement dans l'âme et la structure de (X)yzz.ai.