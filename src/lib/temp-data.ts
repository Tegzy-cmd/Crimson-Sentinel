
import type { CrimeReport, CitizenProfile } from './types';

// --- Data Generation Helpers ---

const firstNamesMale = ["Ade", "Bayo", "Chidi", "Dele", "Emeka", "Femi", "Gozie", "Habib", "Ikenna", "Jide", "Kelechi", "Lekan", "Musa", "Nnamdi", "Obinna", "Pascal", "Qudus", "Rotimi", "Sani", "Tunde", "Uche", "Victor", "Wale", "Yemi", "Zubair"];
const firstNamesFemale = ["Ada", "Bimpe", "Chioma", "Dayo", "Ezinne", "Funke", "Grace", "Halima", "Ifeoma", "Jumoke", "Kemi", "Lola", "Mercy", "Ngozi", "Ola", "Patience", "Queen", "Rashida", "Sade", "Titi", "Uju", "Victoria", "Wunmi", "Yewande", "Zainab"];
const lastNames = ["Adeboye", "Babangida", "Ciroma", "Dangote", "Ekwueme", "Fashola", "Gowon", "Ibrahim", "Jega", "Kuteyi", "Lawal", "Musa", "Nwachukwu", "Okonjo", "Popoola", "Quadri", "Rotimi", "Shagari", "Tinubu", "Uba", "Vatsa", "Williams", "Yaradua", "Zik"];
const cities = ["Lagos", "Abuja", "Kano", "Ibadan", "Port Harcourt", "Benin City", "Kaduna", "Enugu"];
const lagosAreas = ["Ikeja", "Surulere", "Victoria Island", "Lekki", "Yaba", "Apapa", "Mushin", "Ikorodu", "Festac"];
const abujaAreas = ["Wuse", "Garki", "Maitama", "Asokoro", "Jabi", "Utako", "Gwarinpa"];
const streetNames = ["Adeola Odeku", "Allen Avenue", "Bode Thomas", "Broad Street", "Marina", "Adetokunbo Ademola Crescent", "Aminu Kano Crescent", "Ozumba Mbadiwe"];
const skinTones = ["Dark", "Brown", "Light Brown", "Fair"];
const features = ["Facial tattoo", "Noticeable scar", "Wears glasses", "Limping gait", "Gold tooth", "Distinctive accent", "Pierced eyebrow"];
const crimeTypes: CrimeReport['crimeType'][] = ['Theft', 'Assault', 'Burglary', 'Robbery', 'Vandalism', 'Fraud'];
const assetTypes = ["Motorcycle", "Toyota Camry 2010", "Business Stall", "Farmland", "Real Estate Holdings", "Stock Portfolio", "KEKE NAPEP"];

const getRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;
const generateId = (prefix: string, index: number) => `${prefix}-${String(index + 1).padStart(3, '0')}`;

// --- Generate Citizen Profiles (100) ---

export const citizenProfiles: CitizenProfile[] = Array.from({ length: 100 }, (_, i) => {
    const gender = Math.random() > 0.5 ? 'Male' : 'Female';
    const firstName = gender === 'Male' ? getRandom(firstNamesMale) : getRandom(firstNamesFemale);
    const lastName = getRandom(lastNames);
    const city = getRandom(cities);
    const area = city === 'Lagos' ? getRandom(lagosAreas) : city === 'Abuja' ? getRandom(abujaAreas) : "Main";
    const hasOffense = Math.random() > 0.7;
    const profileId = generateId('CP', i);

    return {
        profileId: profileId,
        name: `${firstName} ${lastName}`,
        age: getRandomInt(18, 70),
        gender: gender,
        height: getRandomInt(150, 195),
        weight: getRandomInt(50, 110),
        skinTone: getRandom(skinTones),
        profilePictureUrl: `https://picsum.photos/seed/${profileId}/400/400`,
        lastKnownResidence: `${getRandomInt(1, 200)}, ${getRandom(streetNames)} Street, ${area}, ${city}`,
        nextOfKin: `${gender === 'Male' ? getRandom(firstNamesFemale) : getRandom(firstNamesMale)} ${lastName} (${gender === 'Male' ? 'Sister' : 'Brother'})`,
        distinguishingFeatures: Math.random() > 0.5 ? getRandom(features) : 'N/A',
        biometrics: Math.random() > 0.5 ? {
            fingerprintHash: `fprint-${Buffer.from(profileId).toString('hex')}`,
            dnaSignature: `dna-sig-${Buffer.from(profileId).toString('hex')}`,
        } : undefined,
        previousOffenses: hasOffense ? [{
            offense: getRandom(crimeTypes),
            date: new Date(getRandomInt(2018, 2023), getRandomInt(0, 11), getRandomInt(1, 28)).toISOString(),
            caseId: `CR-${getRandomInt(2018, 2023)}-${getRandomInt(100, 999)}`,
        }] : [],
        knownAssociates: [], // Will be populated later
        family: [],
        relationships: [],
        estimatedNetWorth: hasOffense ? getRandomInt(50000, 2000000) : getRandomInt(200000, 50000000),
        knownAssets: Math.random() > 0.4 ? [getRandom(assetTypes)] : [],
    };
});

// Populate some known associates
for (let i = 0; i < 20; i++) {
    const idx1 = getRandomInt(0, 99);
    const idx2 = getRandomInt(0, 99);
    if (idx1 !== idx2) {
        const p1 = citizenProfiles[idx1];
        const p2 = citizenProfiles[idx2];
        if (!p1.knownAssociates?.includes(p2.profileId)) {
            p1.knownAssociates = [...(p1.knownAssociates || []), p2.profileId];
        }
        if (!p2.knownAssociates?.includes(p1.profileId)) {
            p2.knownAssociates = [...(p2.knownAssociates || []), p1.profileId];
        }
    }
}


// --- Generate Crime Reports (100) ---

export const crimeReports: CrimeReport[] = Array.from({ length: 100 }, (_, i) => {
    const crimeType = getRandom(crimeTypes);
    const city = getRandom(cities);
    const area = city === 'Lagos' ? getRandom(lagosAreas) : city === 'Abuja' ? getRandom(abujaAreas) : "Central";
    const statusOptions: CrimeReport['status'][] = ['Open', 'Under Investigation', 'Closed'];
    const status = getRandom(statusOptions);

    const numSuspects = status === 'Closed' ? getRandomInt(1, 2) : getRandomInt(0, 1);
    const suspects = Array.from({ length: numSuspects }, () => citizenProfiles[getRandomInt(0, 99)].profileId);
    
    const numVictims = getRandomInt(1, 2);
    const victims = Array.from({ length: numVictims }, () => {
        const victimProfile = citizenProfiles[getRandomInt(0, 99)];
        // Ensure victim is not also a suspect in the same crime
        return suspects.includes(victimProfile.profileId) ? "Unknown" : victimProfile.profileId;
    });

    return {
        caseId: `CR-2024-${String(i + 1).padStart(3, '0')}`,
        transactionHash: `0x${Buffer.from(`tx-${i}`).toString('hex')}${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`,
        crimeType: crimeType,
        location: `${getRandomInt(1, 200)}, ${getRandom(streetNames)}, ${area}`,
        city: city,
        date: new Date(2024, getRandomInt(0, 5), getRandomInt(1, 30)).toISOString(),
        status: status,
        description: `Incident of ${crimeType} reported in the area of ${area}. ${status === 'Open' ? 'Awaiting assignment.' : 'Investigation ongoing.'} ${numSuspects > 0 ? 'Suspect(s) identified.' : 'Suspect(s) currently unknown.'}`,
        evidence: Math.random() > 0.3 ? [
            { id: `EV-${i}-A`, name: `item_${i}.jpg`, hash: `0x${Buffer.from(`ev-${i}`).toString('hex')}` }
        ] : [],
        suspects: suspects,
        victims: victims,
    };
});
