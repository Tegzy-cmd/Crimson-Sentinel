
import type { CrimeReport, CitizenProfile } from './types';

export const crimeReports: CrimeReport[] = [
    {
        caseId: 'CR-2024-001',
        transactionHash: '0xabc123...',
        crimeType: 'Robbery',
        location: '123 Eko St, Victoria Island',
        city: 'Lagos',
        date: '2024-05-01T14:30:00.000Z',
        status: 'Open',
        description: 'Armed robbery at a jewelry store. Suspects were masked and escaped in a black sedan.',
        evidence: [
            { id: 'EV-001-A', name: 'cctv_footage.mp4', hash: '0x...'},
            { id: 'EV-001-B', name: 'witness_statement_1.pdf', hash: '0x...'}
        ],
        suspects: [],
        victims: ['Store Owner']
    },
    {
        caseId: 'CR-2024-002',
        transactionHash: '0xdef456...',
        crimeType: 'Assault',
        location: 'City Park, Ikeja',
        city: 'Lagos',
        date: '2024-05-03T20:00:00.000Z',
        status: 'Under Investigation',
        description: 'A physical altercation between two individuals. One victim hospitalized with minor injuries.',
        evidence: [],
        suspects: ['CP-001'],
        victims: ['CP-003']
    },
    {
        caseId: 'CR-2024-003',
        transactionHash: '0xghi789...',
        crimeType: 'Burglary',
        location: '456 Allen Avenue, Ikeja',
        city: 'Lagos',
        date: '2024-05-05T03:00:00.000Z',
        status: 'Closed',
        description: 'Residential burglary. Electronics and jewelry were stolen. Suspect apprehended.',
        evidence: [{ id: 'EV-003-A', name: 'fingerprints.jpg', hash: '0x...'}],
        suspects: ['CP-002'],
        victims: ['Homeowner']
    },
    {
        caseId: 'CR-2024-004',
        transactionHash: '0xjkl012...',
        crimeType: 'Fraud',
        location: 'Online Transaction',
        city: 'Abuja',
        date: '2024-05-10T00:00:00.000Z',
        status: 'Under Investigation',
        description: 'Victim reported losing ₦500,000 in an online investment scam. Tracing digital footprint.',
        evidence: [{ id: 'EV-004-A', name: 'transaction_logs.csv', hash: '0x...'}],
        suspects: [],
        victims: ['CP-004']
    },
    {
        caseId: 'CR-2024-005',
        transactionHash: '0xmnop345...',
        crimeType: 'Vandalism',
        location: 'National Theatre, Iganmu',
        city: 'Lagos',
        date: '2024-05-12T23:00:00.000Z',
        status: 'Open',
        description: 'Graffiti and property damage reported at a public monument.',
        evidence: [{ id: 'EV-005-A', name: 'damage_photos.zip', hash: '0x...'}],
        suspects: [],
        victims: ['State']
    },
     {
        caseId: 'CR-2024-006',
        transactionHash: '0xqrst678...',
        crimeType: 'Robbery',
        location: '88 Marina Rd, Lagos Island',
        city: 'Lagos',
        date: '2024-05-15T21:45:00.000Z',
        status: 'Open',
        description: 'A tourist was mugged at knifepoint. Wallet and phone were stolen. Suspect had a facial tattoo.',
        evidence: [],
        suspects: [],
        victims: ['Tourist']
    }
];

export const citizenProfiles: CitizenProfile[] = [
    {
        profileId: 'CP-001',
        name: 'Adekunle "Ade" Bello',
        age: 32,
        gender: 'Male',
        height: 180,
        weight: 85,
        skinTone: 'Dark Brown',
        profilePictureUrl: 'https://picsum.photos/seed/CP-001/400/400',
        lastKnownResidence: '15, Bode Thomas Street, Surulere, Lagos',
        nextOfKin: 'Funke Bello (Sister)',
        distinguishingFeatures: 'Noticeable scar above right eyebrow. Frequents local bars.',
        biometrics: {
            fingerprintHash: 'fprint-hash-ade-bello-xyz',
            dnaSignature: 'dna-sig-ade-bello-xyz',
        },
        previousOffenses: [
            { offense: 'Petty Theft', date: '2020-01-15T00:00:00.000Z', caseId: 'CR-2020-112' },
            { offense: 'Public Intoxication', date: '2022-06-20T00:00:00.000Z', caseId: 'CR-2022-543' }
        ],
        knownAssociates: ['CP-002'],
        family: ['Funke Bello (Sister)'],
        estimatedNetWorth: 500000,
        knownAssets: ['Motorcycle (Bajaj Boxer)'],
    },
    {
        profileId: 'CP-002',
        name: 'Chinedu "Chi" Okoro',
        age: 28,
        gender: 'Male',
        height: 175,
        weight: 70,
        skinTone: 'Light Brown',
        profilePictureUrl: 'https://picsum.photos/seed/CP-002/400/400',
        lastKnownResidence: 'Unknown, previously Mushin area',
        distinguishingFeatures: 'Tattoo of a black scorpion on his left forearm. Known electronics dealer.',
        biometrics: {
            fingerprintHash: 'fprint-hash-chinedu-okoro-xyz',
        },
        previousOffenses: [
            { offense: 'Receiving Stolen Property', date: '2021-11-05T00:00:00.000Z', caseId: 'CR-2021-890' },
        ],
        knownAssociates: ['CP-001'],
        estimatedNetWorth: 1200000,
        knownAssets: ['Electronics Stall at Alaba Market'],
    },
    {
        profileId: 'CP-003',
        name: 'Fatima Aliyu',
        age: 45,
        gender: 'Female',
        height: 165,
        weight: 75,
        skinTone: 'Brown',
        profilePictureUrl: 'https://picsum.photos/seed/CP-003/400/400',
        lastKnownResidence: '7, Ademola Adetokunbo Crescent, Wuse 2, Abuja',
        distinguishingFeatures: 'Wears prescription glasses.',
        previousOffenses: [],
        knownAssociates: [],
    },
    {
        profileId: 'CP-004',
        name: 'Tunde Adeyemi',
        age: 55,
        gender: 'Male',
        height: 170,
        weight: 88,
        skinTone: 'Dark',
        profilePictureUrl: 'https://picsum.photos/seed/CP-004/400/400',
        lastKnownResidence: '22, Glover Road, Ikoyi, Lagos',
        distinguishingFeatures: 'N/A',
        previousOffenses: [],
        knownAssociates: [],
        estimatedNetWorth: 25000000,
        knownAssets: ['Real estate holdings', 'Stock portfolio']
    }
];
