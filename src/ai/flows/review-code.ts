
'use server';

/**
 * @fileOverview Un agent IA qui analyse et critique des extraits de code.
 *
 * - reviewCode - Une fonction qui prend un code et retourne une revue constructive.
 */

import { ai } from '../genkit';
import { googleAI } from '@genkit-ai/google-genai';
import {
  ReviewCodeInputSchema,
  ReviewCodeOutputSchema,
  type ReviewCodeInput,
  type ReviewCodeOutput,
} from '@/ai/types';

export async function reviewCode(input: ReviewCodeInput): Promise<ReviewCodeOutput> {
  return reviewFlow(input);
}

const reviewPrompt = ai.definePrompt({
  name: 'reviewCodePrompt',
  input: { schema: ReviewCodeInputSchema },
  output: { schema: ReviewCodeOutputSchema, format: 'json' },
  model: googleAI.model('gemini-1.5-pro-latest'),
  prompt: `Vous êtes un développeur senior expert et un pédagogue. Votre mission est de faire une revue de code constructive sur l'extrait fourni par l'utilisateur en langage **{{{language}}}**.

Code à analyser :
\`\`\`
{{{code}}}
\`\`\`

Analysez le code en vous concentrant sur les points suivants :
1.  **Lisibilité :** Le code est-il clair, bien nommé et facile à comprendre ?
2.  **Bonnes Pratiques :** Le code suit-il les conventions et les idiomes du langage ? Y a-t-il des anti-patterns ?
3.  **Erreurs Potentielles :** Y a-t-il des bugs logiques, des cas non gérés ou des risques de performance ?
4.  **Suggestions d'Amélioration :** Proposez des alternatives plus élégantes, plus performantes ou plus robustes.

Rédigez une revue de code en **français**, sous forme de points clairs et actionnables. Votre réponse doit être au format JSON et inclure uniquement le champ "review".`,
});

const reviewFlow = ai.defineFlow(
  {
    name: 'reviewFlow',
    inputSchema: ReviewCodeInputSchema,
    outputSchema: ReviewCodeOutputSchema,
  },
  async (input) => {
    // Pour l'instant, on suppose que le code vient du presse-papiers ou d'une sélection.
    // Une version future pourrait lire directement depuis un fichier dans VS Code.
    if (!input.code) {
        throw new Error("Aucun code fourni pour la revue.");
    }
    
    const { output } = await reviewPrompt(input);
    if (!output) {
      throw new Error("(X)code n'a pas pu analyser le code. Veuillez réessayer.");
    }
    return output;
  }
);
