import { genkit } from 'genkit';
import { vertexAI } from '@genkit-ai/vertexai';

let selectedModel = 'gemini-1.5-flash';

export const ai = genkit({
  plugins: [
    vertexAI({
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      location: 'us-central1',
    }),
  ],
  model: selectedModel,
});
