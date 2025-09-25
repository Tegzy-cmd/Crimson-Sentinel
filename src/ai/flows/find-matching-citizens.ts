'use server';
/**
 * @fileOverview An AI agent to find matching citizen profiles based on a generated mugshot.
 *
 * - findMatchingCitizens - A function that triggers the citizen matching flow.
 * - FindMatchingCitizensInput - The input type for the findMatchingCitizens function.
 * - FindMatchingCitizensOutput - The return type for the findMatchingCitizens function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { CitizenProfile } from '@/lib/types';

export const FindMatchingCitizensInputSchema = z.object({
  mugshotDataUri: z
    .string()
    .describe(
      "A generated mugshot of a person of interest, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
    citizenProfiles: z.array(z.custom<CitizenProfile>()).describe('A list of citizen profiles to search through.'),
});
export type FindMatchingCitizensInput = z.infer<typeof FindMatchingCitizensInputSchema>;

export const FindMatchingCitizensOutputSchema = z.object({
  matchingCitizenIds: z.array(z.string()).describe('A list of profile IDs of citizens who are a potential match to the provided mugshot.'),
});
export type FindMatchingCitizensOutput = z.infer<typeof FindMatchingCitizensOutputSchema>;

export async function findMatchingCitizens(input: FindMatchingCitizensInput): Promise<FindMatchingCitizensOutput> {
  return findMatchingCitizensFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findMatchingCitizensPrompt',
  input: {schema: z.object({ mugshotDataUri: z.string(), citizenProfile: z.custom<CitizenProfile>() })},
  output: {schema: z.object({ isMatch: z.boolean(), confidence: z.number().optional(), reasoning: z.string().optional() })},
  prompt: `You are a forensic analysis expert. Your task is to determine if the provided citizen profile is a likely match for the person in the generated mugshot.

Analyze the citizen's photo and their physical description (age, gender, height, weight, skin tone, distinguishing features). Compare this information with the provided mugshot.

Citizen Profile:
- Name: {{{citizenProfile.name}}}
- Age: {{{citizenProfile.age}}}
- Gender: {{{citizenProfile.gender}}}
- Height: {{{citizenProfile.height}}} cm
- Weight: {{{citizenProfile.weight}}} kg
- Skin Tone: {{{citizenProfile.skinTone}}}
- Distinguishing Features: {{{citizenProfile.distinguishingFeatures}}}
- Photo: {{media url=citizenProfile.profilePictureUrl}}

Mugshot to match against:
{{media url=mugshotDataUri}}

Based on your analysis, set the 'isMatch' field to true or false. If it is a match, provide a confidence score between 0 and 1. Provide a brief reasoning for your decision.`,
});

const findMatchingCitizensFlow = ai.defineFlow(
  {
    name: 'findMatchingCitizensFlow',
    inputSchema: FindMatchingCitizensInputSchema,
    outputSchema: FindMatchingCitizensOutputSchema,
  },
  async ({ mugshotDataUri, citizenProfiles }) => {
    const matchingCitizenIds: string[] = [];

    // This is a simplified approach. In a real-world scenario, you might run these in parallel.
    for (const citizen of citizenProfiles) {
        if (!citizen.profilePictureUrl) continue;

        try {
            const { output } = await prompt({ mugshotDataUri, citizenProfile: citizen });
            if (output?.isMatch && (output.confidence ?? 0) > 0.6) { // Confidence threshold
                matchingCitizenIds.push(citizen.profileId);
            }
        } catch (e) {
            console.error(`Error processing citizen ${citizen.profileId}:`, e);
        }
    }

    return { matchingCitizenIds };
  }
);
