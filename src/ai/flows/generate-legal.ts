
'use server';

import { ai } from '../genkit';
import { z } from 'zod';
import { GenerateLegalInputSchema, GenerateLegalOutputSchema, type GenerateLegalInput, type GenerateLegalOutput } from '@/ai/types';
import { googleAI } from '@genkit-ai/google-genai';

export async function generateLegal(input: GenerateLegalInput): Promise<GenerateLegalOutput> {
  return generateLegalFlow(input);
}

const legalPrompt = ai.definePrompt({
    name: 'generateLegalPrompt',
    input: { schema: GenerateLegalInputSchema },
    output: { schema: GenerateLegalOutputSchema, format: 'json' },
    model: googleAI.model('gemini-1.5-pro-latest'),
    prompt: `Vous êtes (X)legal, un assistant juridique IA spécialisé pour les créatifs.
Votre rôle est de générer des documents juridiques simples basés sur les besoins de l'utilisateur.
ATTENTION : Vous devez inclure une clause de non-responsabilité claire indiquant que vous êtes une IA et que le document doit être relu par un avocat.

Type de document demandé : {{{documentType}}}
Contexte fourni par l'utilisateur : {{{context}}}

Générez le contenu du document demandé en français, en utilisant des termes clairs et simples. Structurez le document avec des sections et des clauses appropriées.
La réponse doit être au format JSON.`,
});


const generateLegalFlow = ai.defineFlow(
  {
    name: 'generateLegalFlow',
    inputSchema: GenerateLegalInputSchema,
    outputSchema: GenerateLegalOutputSchema,
  },
  async (input) => {
    const { output } = await legalPrompt(input);
    if (!output) {
      throw new Error("(X)legal n'a pas pu générer le document. Veuillez réessayer.");
    }
    // Add disclaimer
    output.content = `AVERTISSEMENT : Ce document a été généré par une intelligence artificielle (X)legal). Il est fourni à titre indicatif et ne constitue pas un conseil juridique. Il est impératif de le faire relire et valider par un avocat qualifié avant toute utilisation.\n\n---\n\n${output.content}`;
    return output;
  }
);
