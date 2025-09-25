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

export type SuspectProfile = {
  profileId: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  height?: number; // in cm
  weight?: number; // in kg
  skinTone?: string;
  profilePictureUrl?: string;
  lastKnownResidence: string;
  nextOfKin?: string;
  distinguishingFeatures: string;
  biometrics?: {
    fingerprintHash?: string;
    retinalScanHash?: string;
    dnaSignature?: string;
  };
  previousOffenses: {
    offense: string;
    date: string;
    caseId: string;
  }[];
  knownAssociates: string[];
  family?: string[];
  relationships?: string[];
  estimatedNetWorth?: number;
  knownAssets?: string[];
};

export type CitizenProfile = SuspectProfile;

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
