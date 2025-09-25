
'use server';
/**
 * @fileOverview An AI agent to generate a facial image from a textual description.
 *
 * - generateMugshotFromDescription - A function that triggers the image generation flow.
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
        model: googleAI.model('gemini-1.5-flash'),
        prompt: `Generate a photorealistic facial image of a person based on the following description. The image should be a clear, front-facing portrait with a neutral expression and a simple background. Do not include any text or artifacts on the image.

Description: "${description}"`,
        config: {
          responseModalities: ['IMAGE'],
        },
      });
      
      if (!media.url) {
        throw new Error('Image generation failed to return a data URI.');
      }

      return { mugshotDataUri: media.url };
  }
);
