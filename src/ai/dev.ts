'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-crime-profiles-with-ai.ts';
import '@/ai/flows/generate-ai-analysis-report.ts';
import '@/ai/flows/generate-mugshot-from-description.ts';
import '@/ai/flows/find-matching-citizens.ts';
import '@/ai/flows/generate-behavioral-analysis.ts';
