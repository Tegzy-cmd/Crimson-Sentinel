
'use server';
/**
 * @fileOverview An AI agent to generate a detailed investigative report from crime analysis results.
 *
 * - generateAiAnalysisReport - A function that triggers the report generation flow.
 */

import {ai} from '@/ai/genkit';
import { GenerateAiAnalysisReportInputSchema, GenerateAiAnalysisReportOutputSchema } from '@/lib/types';
import type { GenerateAiAnalysisReportInput, GenerateAiAnalysisReportOutput } from '@/lib/types';


export async function generateAiAnalysisReport(input: GenerateAiAnalysisReportInput): Promise<GenerateAiAnalysisReportOutput> {
  return generateAiAnalysisReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAiAnalysisReportPrompt',
  model: 'gemini-1.5-flash',
  input: {schema: GenerateAiAnalysisReportInputSchema},
  output: {schema: GenerateAiAnalysisReportOutputSchema},
  prompt: `You are an expert criminal intelligence analyst. Your task is to generate a formal investigative report based on the results of a previous AI analysis.

The previous analysis provided the following information:
- Potential Connections Summary: {{{potentialConnections}}}
- Updated Suspect Profiles (JSON): {{{updatedSuspectProfiles}}}

Based on this input, create a structured investigative report. The report should be written in a formal, professional tone suitable for law enforcement officers.

The report must include:
1.  A clear and concise Title.
2.  A "Summary" section that gives a high-level overview of the most critical information.
3.  A "Key Findings" section, presented as a list of bullet points, detailing the most important connections, patterns, or new information discovered.
4.  A "Recommendations" section, presented as a list of actionable "next steps" for the investigating officer (e.g., "Interview Suspect X," "Gather CCTV from location Y," "Run financial check on Suspect Z").

Generate the output in the required JSON format.
`,
});

const generateAiAnalysisReportFlow = ai.defineFlow(
  {
    name: 'generateAiAnalysisReportFlow',
    inputSchema: GenerateAiAnalysisReportInputSchema,
    outputSchema: GenerateAiAnalysisReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
