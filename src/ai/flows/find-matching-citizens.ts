'use server';
/**
 * @fileOverview An AI agent to find matching citizen profiles based on a generated mugshot.
 *
 * - findMatchingCitizens - A function that triggers the citizen matching flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { CitizenProfile, FindMatchingCitizensInputSchema, FindMatchingCitizensOutputSchema, type FindMatchingCitizensInput, type FindMatchingCitizensOutput } from '@/lib/types';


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
