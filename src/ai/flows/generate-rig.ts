
'use server';

import { ai } from '../genkit';
import { z } from 'zod';
import { GenerateRigInputSchema, GenerateRigOutputSchema, type GenerateRigInput, type GenerateRigOutput } from '@/ai/types';
import { googleAI } from '@genkit-ai/google-genai';

export async function generateRig(input: GenerateRigInput): Promise<GenerateRigOutput> {
  return generateRigFlow(input);
}

const rigPrompt = ai.definePrompt({
    name: 'generateRigPrompt',
    input: { schema: GenerateRigInputSchema },
    output: { schema: GenerateRigOutputSchema, format: 'json' },
    model: googleAI.model('gemini-1.5-pro-latest'),
    prompt: `Vous êtes (X)rig, un expert en rigging et animation 3D.
Votre mission est de générer une structure de squelette (armature) et des animations de base pour un modèle 3D.

Type de modèle : {{{modelType}}}
Description du modèle : {{{description}}}
Animations de base demandées : {{{animations.join(', ')}}}

En vous basant sur ces informations, générez :
1.  Une liste hiérarchique de "bones" (os) pour former un squelette plausible. Chaque os doit avoir un nom et peut avoir des enfants.
2.  Pour chaque animation demandée, décrivez les étapes clés du mouvement (keyframes) en termes de rotation et de position des os principaux.

Répondez en français au format JSON.`,
});


const generateRigFlow = ai.defineFlow(
  {
    name: 'generateRigFlow',
    inputSchema: GenerateRigInputSchema,
    outputSchema: GenerateRigOutputSchema,
  },
  async (input) => {
    // Note: This is a simulation. A real implementation would involve complex 3D geometry processing.
    // Here, we generate a plausible textual description of a rig and animations.
    const { output } = await rigPrompt(input);
    if (!output) {
      throw new Error("(X)rig n'a pas pu générer le squelette. Veuillez réessayer.");
    }
    return output;
  }
);
