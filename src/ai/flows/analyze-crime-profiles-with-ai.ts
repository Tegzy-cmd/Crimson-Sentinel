'use server';
/**
 * @fileOverview An AI agent to analyze crime reports and suspect profiles to identify connections and update profiles.
 *
 * - analyzeCrimeProfiles - A function that triggers the crime profile analysis flow.
 * - AnalyzeCrimeProfilesInput - The input type for the analyzeCrimeProfiles function.
 * - AnalyzeCrimeProfilesOutput - The return type for the analyzeCrimeProfiles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCrimeProfilesInputSchema = z.object({
  crimeReports: z
    .string()
    .describe('A collection of crime reports in JSON format.'),
  suspectProfiles: z
    .string()
    .describe('A collection of suspect profiles in JSON format.'),
});
export type AnalyzeCrimeProfilesInput = z.infer<typeof AnalyzeCrimeProfilesInputSchema>;

const AnalyzeCrimeProfilesOutputSchema = z.object({
  updatedSuspectProfiles: z
    .string()
    .describe('Updated suspect profiles in JSON format with new connections and information.'),
  potentialConnections: z
    .string()
    .describe('A summary of potential connections identified between crime reports and suspect profiles.'),
});
export type AnalyzeCrimeProfilesOutput = z.infer<typeof AnalyzeCrimeProfilesOutputSchema>;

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
