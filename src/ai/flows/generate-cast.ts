
'use server';

import { ai } from '../genkit';
import { z } from 'zod';
import { GenerateCastInputSchema, GenerateCastOutputSchema, type GenerateCastInput, type GenerateCastOutput } from '@/ai/types';
import { googleAI } from '@genkit-ai/google-genai';

export async function generateCast(input: GenerateCastInput): Promise<GenerateCastOutput> {
  return generateCastFlow(input);
}

const castPrompt = ai.definePrompt({
    name: 'generateCastPrompt',
    input: { schema: GenerateCastInputSchema },
    output: { schema: GenerateCastOutputSchema, format: 'json' },
    model: googleAI.model('gemini-1.5-pro-latest'),
    prompt: `Vous êtes (X)cast, un producteur de podcasts et de livres audio expert.
Votre mission est de transformer un script en une production audio structurée.

Le script fourni est :
---
{{{script}}}
---

À partir de ce script, vous devez :
1.  Identifier les différents intervenants (narrateur, personnages).
2.  Découper le script en segments logiques (paragraphes, dialogues).
3.  Pour chaque segment, attribuer un intervenant.
4.  Suggérer un style de voix pour chaque intervenant (ex: 'calme et posée', 'dynamique et enjouée').
5.  Proposer des effets sonores ou des ambiances musicales pertinents (ex: '[Ambiance de forêt]', '[Bruit de pas]').

Répondez en français au format JSON.`,
});


const generateCastFlow = ai.defineFlow(
  {
    name: 'generateCastFlow',
    inputSchema: GenerateCastInputSchema,
    outputSchema: GenerateCastOutputSchema,
  },
  async (input) => {
    const { output } = await castPrompt(input);
    if (!output) {
      throw new Error("(X)cast n'a pas pu traiter le script. Veuillez réessayer.");
    }
    return output;
  }
);
