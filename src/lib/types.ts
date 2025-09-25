import { z } from 'genkit';

export type CrimeReport = {
  caseId: string;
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
  profilePictureUrl: z.string().format("uri").optional(),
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
    date: z.string().format("date-time"),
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

// Schema for generateMugshotFromDescription flow
export const GenerateMugshotFromDescriptionInputSchema = z.object({
  description: z.string().describe('A detailed textual description of a person of interest.'),
});
export type GenerateMugshotFromDescriptionInput = z.infer<typeof GenerateMugshotFromDescriptionInputSchema>;

export const GenerateMugshotFromDescriptionOutputSchema = z.object({
  mugshotDataUri: z
    .string()
    .describe(
      "The generated mugshot image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateMugshotFromDescriptionOutput = z.infer<typeof GenerateMugshotFromDescriptionOutputSchema>;


// Schema for findMatchingCitizens flow
export const FindMatchingCitizensInputSchema = z.object({
  mugshotDataUri: z
    .string()
    .describe(
      "A generated mugshot of a person of interest, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
    citizenProfiles: z.array(z.custom<CitizenProfile>()).describe('A list of citizen profiles to search through.'),
});
export type FindMatchingCitizensInput = z.infer<typeof FindMatchingCitizensInputSchema>;

export const FindMatchingCitizensOutputSchema = z.object({
  matchingCitizenIds: z.array(z.string()).describe('A list of profile IDs of citizens who are a potential match to the provided mugshot.'),
});
export type FindMatchingCitizensOutput = z.infer<typeof FindMatchingCitizensOutputSchema>;

// Schema for behavioral analysis flow
export const BehavioralAnalysisOutputSchema = z.object({
    personalityTraits: z.string().describe("A summary of the individual's likely personality characteristics."),
    modusOperandi: z.string().describe("The individual's likely method of operation if they have a criminal history."),
    potentialRiskAssessment: z.string().describe("An assessment of the individual's potential risk to public safety."),
    socialNetworkAnalysis: z.string().describe("An analysis of the individual's social connections."),
});
export type BehavioralAnalysisOutput = z.infer<typeof BehavioralAnalysisOutputSchema>;
