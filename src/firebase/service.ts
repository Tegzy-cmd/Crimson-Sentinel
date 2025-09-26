
import { collection, getDocs, doc, setDoc, updateDoc, onSnapshot } from 'firebase/firestore';
import { firestore } from './config';
import type { CrimeReport, CitizenProfile, InvestigativeReport, AuditLog, UserRole } from '@/lib/types';
import { getAuth } from 'firebase/auth';

// --- Audit Log Service ---
export async function addAuditLog(
    action: AuditLog['action'],
    context: string,
    details: string
) {
    const auth = getAuth();
    const currentUser = auth.currentUser;
    // In a real app, role would be securely derived from a custom claim or session, not client state.
    // For this demo, we'll fetch it from a client-side hook placeholder if needed, or just use a mock user.
    const mockUser = { name: "System", role: 'Administrator' as UserRole };
    
    if (!currentUser) {
        console.warn("No authenticated user found for audit log. Using system user.");
    }
    
    // This is a simplified user object for the log.
    const logUser = currentUser 
        ? { name: currentUser.displayName || 'Unknown', role: 'Investigator' as UserRole } // Role needs to be fetched
        : mockUser;

    const logId = `log-${Date.now()}`;
    const log: Omit<AuditLog, 'user'> & { user: { name: string; role: UserRole } } = {
        id: logId,
        timestamp: new Date().toISOString(),
        user: logUser,
        action,
        context,
        details,
    };
    const logRef = doc(collection(firestore, 'audit-logs'), logId);
    await setDoc(logRef, log);
}

// Fetch all audit logs
export async function getAuditLogs(): Promise<AuditLog[]> {
    const logsCollection = collection(firestore, 'audit-logs');
    const snapshot = await getDocs(logsCollection);
    return snapshot.docs.map(doc => doc.data() as AuditLog).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

// Real-time listener for audit logs
export function onAuditLogsSnapshot(callback: (logs: AuditLog[]) => void): () => void {
    const logsCollection = collection(firestore, 'audit-logs');
    return onSnapshot(logsCollection, (snapshot) => {
        const logs = snapshot.docs.map(doc => doc.data() as AuditLog);
        callback(logs);
    });
}


// --- Crime Report Services ---

// Fetch all crime reports
export async function getCrimeReports(): Promise<CrimeReport[]> {
    const reportsCollection = collection(firestore, 'crime-reports');
    const snapshot = await getDocs(reportsCollection);
    return snapshot.docs.map(doc => doc.data() as CrimeReport);
}

// Add a new crime report
export async function addCrimeReport(report: Omit<CrimeReport, 'crimeType'> & { crimeType: string }) {
    const reportCollection = collection(firestore, 'crime-reports');
    const reportRef = doc(reportCollection, report.caseId);
    await setDoc(reportRef, report);
    await addAuditLog('CREATE', 'Crime Report', `Filed new report: ${report.caseId} (${report.crimeType})`);
}

// Update the status of a crime report
export async function updateCrimeReportStatus(caseId: string, status: CrimeReport['status']) {
    const reportRef = doc(firestore, 'crime-reports', caseId);
    await updateDoc(reportRef, { status });
    await addAuditLog('UPDATE', 'Crime Report', `Updated status of ${caseId} to "${status}"`);
}

// --- Citizen Profile Services ---

// Fetch all citizen profiles
export async function getCitizenProfiles(): Promise<CitizenProfile[]> {
    const profilesCollection = collection(firestore, 'citizen-profiles');
    const snapshot = await getDocs(profilesCollection);
    return snapshot.docs.map(doc => doc.data() as CitizenProfile);
}

// Add a new citizen profile
export async function addCitizenProfile(profile: CitizenProfile) {
    const profileCollection = collection(firestore, 'citizen-profiles');
    const profileRef = doc(profileCollection, profile.profileId);
    await setDoc(profileRef, profile);
    await addAuditLog('CREATE', 'Citizen Profile', `Created profile for ${profile.name} (${profile.profileId})`);
}


// --- Investigative Report Services ---

// Add a new investigative report
export async function addInvestigativeReport(report: InvestigativeReport) {
    const reportCollection = collection(firestore, 'investigative-reports');
    const reportRef = doc(reportCollection, report.reportId);
    await setDoc(reportRef, report);
    await addAuditLog('CREATE', 'AI Report', `Generated new investigative report: ${report.reportId}`);
}
