
import { collection, getDocs, doc, setDoc, updateDoc } from 'firebase/firestore';
import { firestore } from './config';
import type { CrimeReport, CitizenProfile, InvestigativeReport } from '@/lib/types';

// Fetch all crime reports
export async function getCrimeReports(): Promise<CrimeReport[]> {
    const reportsCollection = collection(firestore, 'crime-reports');
    const snapshot = await getDocs(reportsCollection);
    return snapshot.docs.map(doc => doc.data() as CrimeReport);
}

// Fetch all citizen profiles
export async function getCitizenProfiles(): Promise<CitizenProfile[]> {
    const profilesCollection = collection(firestore, 'citizen-profiles');
    const snapshot = await getDocs(profilesCollection);
    return snapshot.docs.map(doc => doc.data() as CitizenProfile);
}

// Add a new crime report
export async function addCrimeReport(report: Omit<CrimeReport, 'crimeType'> & { crimeType: string }) {
    const reportCollection = collection(firestore, 'crime-reports');
    const reportRef = doc(reportCollection, report.caseId);
    await setDoc(reportRef, report);
}

// Add a new citizen profile
export async function addCitizenProfile(profile: CitizenProfile) {
    const profileCollection = collection(firestore, 'citizen-profiles');
    const profileRef = doc(profileCollection, profile.profileId);
    await setDoc(profileRef, profile);
}


// Update the status of a crime report
export async function updateCrimeReportStatus(caseId: string, status: CrimeReport['status']) {
    const reportRef = doc(firestore, 'crime-reports', caseId);
    await updateDoc(reportRef, { status });
}

// Add a new investigative report
export async function addInvestigativeReport(report: InvestigativeReport) {
    const reportCollection = collection(firestore, 'investigative-reports');
    const reportRef = doc(reportCollection, report.reportId);
    await setDoc(reportRef, report);
}
