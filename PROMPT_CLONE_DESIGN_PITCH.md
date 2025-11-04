# Pitch Design : Projet Clone

**À :** Équipe Design (UI/UX, Motion, Design System)  
**De :** Head of Design  
**Objet :** Aligner notre vision sur "Clone" — une interface qui écoute, comprend et agit sans jamais interrompre.

---

## 1. La Vision en Une Phrase

Notre clone numérique est une extension de la pensée, pas une distraction.

**Tagline :** Un geste. Une intention. Le résultat, instantané.

**Le Problème :** La création et la productivité sont constamment interrompues par le changement de contexte. Copier, coller, chercher, reformuler... chaque action est un micro-obstacle qui brise le flux de pensée.

**Notre Promesse :** Offrir une assistance IA co-présente mais invisible. Une intelligence ambiante qui s'invoque d'un geste, livre un résultat utile, et disparaît aussi vite qu'elle est apparue, laissant l'utilisateur dans son flux de travail principal.

**Pourquoi VisionOS-like ?** Parce que cette esthétique incarne notre promesse. Le verre liquide (`glassmorphism`) n'est pas un simple style ; il communique la légèreté, la superposition non intrusive, et la profondeur hiérarchique. Il permet à notre outil de "flotter" au-dessus du travail de l'utilisateur sans jamais le masquer complètement.

**Ce qui fait le "double" :** Notre clone n'est pas un assistant conversationnel classique. C'est un **double numérique**. Il n'attend pas des ordres, il anticipe des intentions. Il ne discute pas, il prépare une "Version 0" du résultat, prête à être utilisée ou modifiée. C'est la différence entre un serviteur et un partenaire de création silencieux.

---

## 2. Moodboard & Références

**Mots-clés :**
- **Verre Liquide :** Translucidité, réfraction douce, profondeur.
- **Profondeur Silencieuse :** Hiérarchie subtile via le flou et l'ombre.
- **Halo Vivant :** L'orbe comme une présence organique, pas mécanique.
- **Focus Ring Doux :** Des indicateurs de focus qui "respirent".
- **Friction Zéro :** Des transitions instantanées et réversibles.

**Références :**
- L'interface de **VisionOS** (pour la superposition et les matériaux).
- Les animations de **Siri** (pour l'orbe).
- L'approche "un seul champ" de **Raycast** (pour la palette de commande).

---

## 3. Principes d'Expérience

1.  **Un Geste, Un Panneau :** `Alt+Espace` est le portail unique. Pas de menus, pas de fenêtres multiples.
2.  **Une Décision à la Fois :** L'interface propose une action primaire claire ("Appliquer") et une secondaire discrète ("Modifier"). Pas de surcharge cognitive.
3.  **Coprésence sans Gêne :** Le panneau est translucide, permettant de garder le contexte du travail principal visible.
4.  **Réversibilité Instantanée :** `Esc` ferme le panneau immédiatement et sans état résiduel, comme s'il n'avait jamais été là.
5.  **Divulgation Progressive :** L'interface de base est minimale. Les options (Persona, Consentements) sont accessibles mais cachées par défaut.

---

## 4. Design System : Tokens & Variables

### Tableau des Tokens

| Élément         | E0 (Base)              | E1 (Surélevé)           | E2 (Action)            | E3 (Focus)             |
| --------------- | ---------------------- | ----------------------- | ---------------------- | ---------------------- |
| **Blur**        | `32px`                 | `48px`                  | `16px`                 | `8px`                  |
| **Tint**        | `rgba(20,20,22,0.6)`   | `rgba(30,30,33,0.7)`    | `rgba(40,40,44,0.8)`   | `rgba(255,255,255,0.1)` |
| **Ombre**       | `0 25px 50px #00000030` | `0 35px 60px #00000040` | `0 10px 20px #00000020` | `none`                 |
| **Bordure**     | `1px solid #ffffff1a`  | `1px solid #ffffff26`   | `1px solid #ffffff33`  | `2px solid #ffffff80`  |
| **Radius**      | `24px` (Panel)         | `16px` (Boutons)        | `99px` (Orbe)          | `12px` (Inputs)        |
| **Focus Ring**  | `2px solid #007AFF`    |                         |                        |                        |

### Variables CSS Prêtes

```css
:root {
  --glass-blur-e0: 32px;
  --glass-tint-e0: rgba(20, 20, 22, 0.6);
  --glass-shadow-e0: 0 25px 50px rgba(0, 0, 0, 0.2);
  --glass-border-e0: 1px solid rgba(255, 255, 255, 0.1);
  --radius-panel: 24px;
  --radius-button: 16px;
  --focus-ring: 2px solid #007AFF;
  --accent-primary: #007AFF;
  --accent-secondary: #E5E5EA;
}
```

---

## 5. Composants Clés & Gestes

### Orb
- **Props :** `state: 'idle' | 'listening' | 'suggesting' | 'working'`, `progress: 0-1`.
- **États :**
  - `idle` : Halo doux et statique.
  - `listening` : Pulsations subtiles et lentes.
  - `suggesting` : Anneaux concentriques qui s'animent.
  - `working` : Un anneau de progression se remplit autour de l'orbe.

### Popup (Sheet)
- **Props :** `open`, `onClose`.
- **Spécifications :** `width: 640px`, `padding: 16px`, `box-shadow: var(--glass-shadow-e0)`, `backdrop-filter: var(--glass-blur-e0)`.
- **Motion In :** `opacity: 0 -> 1`, `scale: 0.95 -> 1` (Durée: 180ms).
- **Motion Out :** `opacity: 1 -> 0`, `scale: 1 -> 0.95` (Durée: 160ms).

---

## 6. Ce qu'on shippe en v1 (Checklist)

- [ ] Page `/clone` avec bouton de démo et documentation.
- [ ] Raccourci `Alt+Espace` fonctionnel pour ouvrir/fermer le popup.
- [ ] Orbe interactif avec les 4 états visuels de base.
- [ ] Palette de commande avec entrée texte et bouton micro (push-to-talk).
- [ ] Un flow mock (ex: résumé de texte) avec affichage de la progression dans la Tasks Lane.
- [ ] Panneau de configuration du Persona (3 étapes) persistant dans `localStorage`.

---

## 7. Risques & Parades

- **Lisibilité sur verre :** Utiliser des scrims (arrière-plans semi-opaques) derrière le texte si nécessaire.
- **Performance du blur :** Prévoir un fallback vers un fond acrylique (translucide mais non flouté) si `prefers-reduced-motion` est activé ou si les performances sont faibles.
- **Sur-animation :** Garder les animations minimales et fonctionnelles. Chaque mouvement doit servir un but.