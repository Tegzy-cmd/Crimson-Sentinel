
'use server';
/**
 * @fileOverview An AI agent to analyze crime reports and suspect profiles to identify connections and update profiles.
 *
 * - analyzeCrimeProfiles - A function that triggers the crime profile analysis flow.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeCrimeProfilesInputSchema, AnalyzeCrimeProfilesOutputSchema } from '@/lib/types';
import type { AnalyzeCrimeProfilesInput, AnalyzeCrimeProfilesOutput, CitizenProfile, CrimeReport } from '@/lib/types';


export async function analyzeCrimeProfiles(input: AnalyzeCrimeProfilesInput): Promise<AnalyzeCrimeProfilesOutput> {
  return analyzeCrimeProfilesFlow(input);
}

const analyzeCrimeProfilesFlow = ai.defineFlow(
  {
    name: 'analyzeCrimeProfilesFlow',
    inputSchema: AnalyzeCrimeProfilesInputSchema,
    outputSchema: AnalyzeCrimeProfilesOutputSchema,
  },
  async (input) => {
    // Mocked implementation
    const suspectProfiles: CitizenProfile[] = JSON.parse(input.suspectProfiles);
    const crimeReports: CrimeReport[] = JSON.parse(input.crimeReports);

    if (suspectProfiles.length === 0 || crimeReports.length === 0) {
      return {
        updatedSuspectProfiles: input.suspectProfiles,
        potentialConnections: "No connections found due to lack of input data.",
      };
    }

    // 1. Select a random suspect to modify
    const suspectIndex = Math.floor(Math.random() * suspectProfiles.length);
    const suspectToUpdate = { ...suspectProfiles[suspectIndex] };

    // 2. Select a random crime report to link
    const crimeReportIndex = Math.floor(Math.random() * crimeReports.length);
    const crimeToLink = crimeReports[crimeReportIndex];

    // 3. Create a new offense to add
    const newOffense = {
      offense: crimeToLink.crimeType,
      date: crimeToLink.date,
      caseId: crimeToLink.caseId,
    };

    // 4. Add the new offense if it doesn't already exist
    if (!suspectToUpdate.previousOffenses) {
        suspectToUpdate.previousOffenses = [];
    }
    const offenseExists = suspectToUpdate.previousOffenses.some(
      (offense) => offense.caseId === newOffense.caseId
    );

    if (!offenseExists) {
      suspectToUpdate.previousOffenses.push(newOffense);
    }
    
    // Also, maybe add an associate
    if (crimeToLink.suspects && crimeToLink.suspects.length > 0) {
        const newAssociate = crimeToLink.suspects[0];
        if (newAssociate !== suspectToUpdate.profileId && !suspectToUpdate.knownAssociates?.includes(newAssociate)) {
            if (!suspectToUpdate.knownAssociates) {
                suspectToUpdate.knownAssociates = [];
            }
            suspectToUpdate.knownAssociates.push(newAssociate);
        }
    }


    // 5. Update the list of profiles
    const updatedProfiles = [...suspectProfiles];
    updatedProfiles[suspectIndex] = suspectToUpdate;

    // 6. Generate a mock connection summary
    const connectionSummaries = [
        `Analysis of case ${crimeToLink.caseId} (${crimeToLink.crimeType}) reveals a possible link to ${suspectToUpdate.name}. Their profile has been updated with this new information based on shared location data.`,
        `A connection has been established between ${suspectToUpdate.name} and the ${crimeToLink.crimeType} incident at ${crimeToLink.location}. Cross-referencing witness descriptions places them in the vicinity.`,
        `Digital forensics from case ${crimeToLink.caseId} suggests communication between a known device of ${suspectToUpdate.name} and other persons of interest related to the ${crimeToLink.crimeType}.`,
        `A pattern has been identified. The M.O. in the ${crimeToLink.crimeType} at ${crimeToLink.location} is consistent with ${suspectToLink.name}'s previous offenses. The profile has been updated to reflect this link.`,
    ];
    const potentialConnections = connectionSummaries[Math.floor(Math.random() * connectionSummaries.length)];


    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2500));

    return {
      updatedSuspectProfiles: JSON.stringify(updatedProfiles, null, 2),
      potentialConnections,
    };
  }
);
