'use server';
/**
 * @fileOverview An AI agent to generate a behavioral analysis of a citizen based on their profile.
 *
 * - generateBehavioralAnalysis - A function that triggers the behavioral analysis flow.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { BehavioralAnalysisOutputSchema, CitizenProfileSchema } from '@/lib/types';
import type { BehavioralAnalysisOutput, CitizenProfile } from '@/lib/types';


export async function generateBehavioralAnalysis(input: CitizenProfile): Promise<BehavioralAnalysisOutput> {
  return generateBehavioralAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBehavioralAnalysisPrompt',
  model: 'gemini-1.5-flash',
  input: {schema: CitizenProfileSchema},
  output: {schema: BehavioralAnalysisOutputSchema},
  prompt: `You are an expert criminal psychologist and behavioral analyst. Your task is to create a detailed behavioral profile for the following individual based on their provided data.

Analyze all aspects of the citizen's profile: personal details, criminal history, known associates, and financial information. Synthesize this information to form a coherent and insightful analysis.

Citizen Profile:
- Name: {{{name}}}
- Age: {{{age}}}
- Gender: {{{gender}}}
- Physical Description: Height {{{height}}}cm, Weight {{{weight}}}kg, {{{skinTone}}} skin tone.
- Distinguishing Features: {{{distinguishingFeatures}}}
- Last Known Residence: {{{lastKnownResidence}}}
- Known Associates: {{#if knownAssociates}}{{#each knownAssociates}}- {{{this}}}\n{{/each}}{{else}}None listed.{{/if}}
- Previous Offenses: {{#if previousOffenses}}{{#each previousOffenses}}- {{{offense}}} ({{{caseId}}}) on {{{date}}}\n{{/each}}{{else}}No previous offenses recorded.{{/if}}
- Estimated Net Worth: {{{estimatedNetWorth}}}
- Known Assets: {{#if knownAssets}}{{#each knownAssets}}- {{{this}}}\n{{/each}}{{else}}None listed.{{/if}}

Based on this data, generate a behavioral analysis that includes:
1.  **Personality Traits**: A summary of the individual's likely personality characteristics (e.g., impulsive, meticulous, charismatic, aggressive, risk-averse).
2.  **Modus Operandi (M.O.)**: If a criminal history exists, describe their likely method of operation. What are the patterns in their behavior?
3.  **Potential Risk Assessment**: Evaluate the individual's potential risk to public safety. Are they likely to re-offend? What kind of threat might they pose?
4.  **Social Network Analysis**: Briefly analyze their social connections. Are they a lone wolf or do they operate in a group? What does their network (or lack thereof) imply?

Generate the output in the required JSON format.
`,
});

const generateBehavioralAnalysisFlow = ai.defineFlow(
  {
    name: 'generateBehavioralAnalysisFlow',
    inputSchema: CitizenProfileSchema,
    outputSchema: BehavioralAnalysisOutputSchema,
  },
  async (profile) => {
    const {output} = await prompt(profile);
    return output!;
  }
);
