'use server';
/**
 * @fileOverview An AI agent to generate a mugshot from a textual description.
 *
 * - generateMugshotFromDescription - A function that triggers the mugshot generation flow.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import { GenerateMugshotFromDescriptionInputSchema, GenerateMugshotFromDescriptionOutputSchema, type GenerateMugshotFromDescriptionInput, type GenerateMugshotFromDescriptionOutput } from '@/lib/types';


export async function generateMugshotFromDescription(input: GenerateMugshotFromDescriptionInput): Promise<GenerateMugshotFromDescriptionOutput> {
  return generateMugshotFromDescriptionFlow(input);
}

const generateMugshotFromDescriptionFlow = ai.defineFlow(
  {
    name: 'generateMugshotFromDescriptionFlow',
    inputSchema: GenerateMugshotFromDescriptionInputSchema,
    outputSchema: GenerateMugshotFromDescriptionOutputSchema,
  },
  async ({ description }) => {
    const { media } = await ai.generate({
        model: googleAI.model('gemini-1.5-flash-latest'),
        prompt: `Generate a photorealistic facial mugshot of a person based on the following description. The image should be a standard police booking photo: front-facing, neutral expression, with a plain, neutral background. Do not include any text or artifacts on the image.

Description: "${description}"`,
        config: {
          aspectRatio: '1:1',
          responseModalities: ['IMAGE'],
        },
      });
      
      if (!media.url) {
        throw new Error('Image generation failed to return a data URI.');
      }

      return { mugshotDataUri: media.url };
  }
);
