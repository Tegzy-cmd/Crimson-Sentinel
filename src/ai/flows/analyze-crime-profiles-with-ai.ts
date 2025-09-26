
'use server';
/**
 * @fileOverview An AI agent to analyze crime reports and suspect profiles to identify connections and update profiles.
 *
 * - analyzeCrimeProfiles - A function that triggers the crime profile analysis flow.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeCrimeProfilesInputSchema, AnalyzeCrimeProfilesOutputSchema } from '@/lib/types';
import type { AnalyzeCrimeProfilesInput, AnalyzeCrimeProfilesOutput } from '@/lib/types';


export async function analyzeCrimeProfiles(input: AnalyzeCrimeProfilesInput): Promise<AnalyzeCrimeProfilesOutput> {
  return analyzeCrimeProfilesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCrimeProfilesPrompt',
  model: 'gemini-1.5-flash',
  input: {schema: AnalyzeCrimeProfilesInputSchema},
  output: {schema: AnalyzeCrimeProfilesOutputSchema},
  prompt: `You are a crime analyst whose job is to analyze crime reports and suspect profiles to identify potential connections and update profiles with relevant information.

Analyze the following crime reports:
{{{crimeReports}}}

Analyze the following suspect profiles:
{{{suspectProfiles}}}

Identify potential connections between the crime reports and suspect profiles. Update the suspect profiles with any relevant information found in the crime reports. Provide a summary of the potential connections identified.

Return the updated suspect profiles and the summary of potential connections in JSON format.

Make sure the JSON is parseable.`,
});

const analyzeCrimeProfilesFlow = ai.defineFlow(
  {
    name: 'analyzeCrimeProfilesFlow',
    inputSchema: AnalyzeCrimeProfilesInputSchema,
    outputSchema: AnalyzeCrimeProfilesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
