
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
    const crimeToLink = crimeReports[Math.floor(Math.random() * crimeReports.length)];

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
    
    // 5. Also, maybe add an associate from the crime report's suspect list
    if (crimeToLink.suspects && crimeToLink.suspects.length > 0) {
        // Find a suspect from the crime report who is NOT the person we're updating
        const newAssociateId = crimeToLink.suspects.find(s => s !== suspectToUpdate.profileId);
        
        // If we found a valid new associate and they aren't already a known associate
        if (newAssociateId && !suspectToUpdate.knownAssociates?.includes(newAssociateId)) {
            if (!suspectToUpdate.knownAssociates) {
                suspectToUpdate.knownAssociates = [];
            }
            suspectToUpdate.knownAssociates.push(newAssociateId);
        }
    }


    // 6. Update the list of profiles
    const updatedProfiles = [...suspectProfiles];
    updatedProfiles[suspectIndex] = suspectToUpdate;

    // 7. Generate a mock connection summary
    const associateProfile = allCitizenProfiles.find(p => p.profileId === newAssociateId);
    const associateName = associateProfile ? associateProfile.name : 'an unidentified individual';

    const connectionSummaries = [
        `Analysis of case ${crimeToLink.caseId} (${crimeToLink.crimeType}) reveals a possible link to ${suspectToUpdate.name}. Their profile has been updated with this new information based on shared location data.`,
        `A connection has been established between ${suspectToUpdate.name} and the ${crimeToLink.crimeType} incident at ${crimeToLink.location}. Cross-referencing witness descriptions places them in the vicinity.`,
        `Digital forensics from case ${crimeToLink.caseId} suggests communication between a known device of ${suspectToUpdate.name} and other persons of interest related to the ${crimeToLink.crimeType}.`,
        `A pattern has been identified. The M.O. in the ${crimeToLink.crimeType} at ${crimeToLink.location} is consistent with ${suspectToUpdate.name}'s previous offenses. The profile has been updated to reflect this link.`,
        `An association has been flagged between ${suspectToUpdate.name} and ${associateName}, who was also listed as a suspect in case ${crimeToLink.caseId}. ${suspectToUpdate.name}'s profile is now updated to reflect this connection.`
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

    