
import { z } from 'zod';

export type CrimeReport = {
  caseId: string;
  transactionHash: string;
  crimeType: 'Theft' | 'Assault' | 'Burglary' | 'Robbery' | 'Vandalism' | 'Fraud';
  location: string;
  city: string;
  date: string;
  status: 'Open' | 'Closed' | 'Under Investigation';
  description: string;
  evidence: { id: string; name: string; hash: string }[];
  suspects: string[];
  victims: string[];
};

export const CitizenProfileSchema = z.object({
  profileId: z.string().describe("Unique identifier for the suspect."),
  name: z.string(),
  age: z.number(),
  gender: z.enum(['Male', 'Female', 'Other']),
  height: z.number().optional().describe("Height in centimeters."),
  weight: z.number().optional().describe("Weight in kilograms."),
  skinTone: z.string().optional(),
  profilePictureUrl: z.string().url().optional(),
  lastKnownResidence: z.string(),
  nextOfKin: z.string().optional(),
  distinguishingFeatures: z.string(),
  biometrics: z.object({
    fingerprintHash: z.string().optional(),
    retinalScanHash: z.string().optional(),
    dnaSignature: z.string().optional()
  }).optional(),
  previousOffenses: z.array(z.object({
    offense: z.string(),
    date: z.string(),
    caseId: z.string()
  })).optional(),
  knownAssociates: z.array(z.string()).optional(),
  family: z.array(z.string()).optional(),
  relationships: z.array(z.string()).optional(),
  estimatedNetWorth: z.number().optional(),
  knownAssets: z.array(z.string()).optional()
});


export type CitizenProfile = z.infer<typeof CitizenProfileSchema>;

export type SuspectProfile = CitizenProfile;

// Schema for behavioral analysis flow
export const BehavioralAnalysisOutputSchema = z.object({
    personalityTraits: z.string().describe("A summary of the individual's likely personality characteristics."),
    modusOperandi: z.string().describe("The individual's likely method of operation if they have a criminal history."),
    potentialRiskAssessment: z.string().describe("An assessment of the individual's potential risk to public safety."),
    socialNetworkAnalysis: z.string().describe("An analysis of the individual's social connections."),
});
export type BehavioralAnalysisOutput = z.infer<typeof BehavioralAnalysisOutputSchema>;

export const MugshotOutputSchema = z.object({
  mugshot: z
    .string()
    .describe(
      'A photorealistic image of a person based on the description, as a data URI.'
    ),
});
export type MugshotOutput = z.infer<typeof MugshotOutputSchema>;

export const MatchingCitizensOutputSchema = z.object({
  matches: z.array(
    z.object({
      profileId: z.string().describe('The profile ID of the matching citizen.'),
      confidence: z
        .number()
        .describe(
          'A confidence score from 0 to 1 on how likely the person is a match.'
        ),
      reasoning: z
        .string()
        .describe(
          'A brief explanation of why the AI considers this a potential match.'
        ),
    })
  ),
});
export type MatchingCitizensOutput = z.infer<
  typeof MatchingCitizensOutputSchema
>;


export type UserRole = 'Administrator' | 'Investigator' | 'Forensics Officer' | 'Command' | 'Clerk' | 'Auditor';
