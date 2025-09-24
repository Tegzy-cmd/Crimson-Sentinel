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
  profilePictureUrl?: string;
  lastKnownAddress: string;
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
};
