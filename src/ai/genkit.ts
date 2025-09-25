import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI(), // no projectId/location here
  ],
  model: 'googleai/gemini-pro',
});
