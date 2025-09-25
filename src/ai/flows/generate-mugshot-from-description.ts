'use server';
/**
 * @fileOverview An AI agent to generate a mugshot from a textual description.
 *
 * - generateMugshotFromDescription - A function that triggers the mugshot generation flow.
 * - GenerateMugshotFromDescriptionInput - The input type for the generateMugshotFromDescription function.
 * - GenerateMugshotFromDescriptionOutput - The return type for the generateMugshotFromDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const GenerateMugshotFromDescriptionInputSchema = z.object({
  description: z.string().describe('A detailed textual description of a person of interest.'),
});
export type GenerateMugshotFromDescriptionInput = z.infer<typeof GenerateMugshotFromDescriptionInputSchema>;

export const GenerateMugshotFromDescriptionOutputSchema = z.object({
  mugshotDataUri: z
    .string()
    .describe(
      "The generated mugshot image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateMugshotFromDescriptionOutput = z.infer<typeof GenerateMugshotFromDescriptionOutputSchema>;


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
        model: googleAI.model('imagen-4.0-fast-generate-001'),
        prompt: `Generate a photorealistic facial mugshot of a person based on the following description. The image should be a standard police booking photo: front-facing, neutral expression, with a plain, neutral background. Do not include any text or artifacts on the image.

Description: "${description}"`,
        config: {
          aspectRatio: '1:1',
        },
      });
      
      if (!media.url) {
        throw new Error('Image generation failed to return a data URI.');
      }

      return { mugshotDataUri: media.url };
  }
);
