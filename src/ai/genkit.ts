import { genkit } from 'genkit';
import { vertexAI } from '@genkit-ai/vertexai';

export const ai = genkit({
  plugins: [
    vertexAI({
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      location: 'us-central1',
    }),
  ],
});
