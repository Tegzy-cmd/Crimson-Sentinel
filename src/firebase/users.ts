import { doc, getDoc, setDoc } from 'firebase/firestore';
import { firestore } from './config';
import type { UserRole } from '@/lib/types';

// Add or update a user's role in Firestore
export async function addUserRole(uid: string, role: UserRole) {
    const userCollection = 'users';
    const userRef = doc(firestore, userCollection, uid);
    await setDoc(userRef, { role });
}

// Get a user's role from Firestore
export async function getUserRole(uid: string): Promise<UserRole | null> {
    const userCollection = 'users';
    const userRef = doc(firestore, userCollection, uid);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
        const data = docSnap.data();
        return data.role as UserRole;
    } else {
        console.warn(`No role document found for user with UID: ${uid}`);
        return null;
    }
}
