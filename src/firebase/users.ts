
import { doc, getDoc, setDoc, collection, getDocs, updateDoc } from 'firebase/firestore';
import { firestore } from './config';
import type { UserRole, AppUser } from '@/lib/types';
import { addAuditLog } from './service';


// This function is for initial user creation during registration
export async function addUserRole(uid: string, role: UserRole) {
    const userCollection = 'users';
    const userRef = doc(firestore, userCollection, uid);
    await setDoc(userRef, { role, disabled: false }, { merge: true });
}

export async function getUserRole(uid: string): Promise<UserRole | null> {
    const userCollection = 'users';
    const userRef = doc(firestore, userCollection, uid);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
        const data = docSnap.data();
        // Return null if user is disabled to prevent login
        if(data.disabled) return null;
        return data.role as UserRole;
    } else {
        console.warn(`No role document found for user with UID: ${uid}`);
        // Default to a non-privileged role if no doc exists, and create one
        await addUserRole(uid, 'Clerk');
        return 'Clerk';
    }
}


// --- Functions for User Management Panel ---

// This function needs admin privileges on the backend to work in a real app
// For this mock, we assume client-side admin has these powers.
export async function getAllUsers(): Promise<AppUser[]> {
    const usersCollection = collection(firestore, 'users');
    const usersSnapshot = await getDocs(usersCollection);
    
    // This is a simplified version. A real app would need a backend function
    // to list auth users and merge the data. Here we just use what's in Firestore.
    const appUsers: AppUser[] = usersSnapshot.docs.map(docSnap => {
        const data = docSnap.data();
        return {
            uid: docSnap.id,
            email: data.email || 'unknown@email.com', // email would come from auth
            displayName: data.displayName || 'Unknown Name', // this would come from auth
            role: data.role || 'Clerk',
            disabled: data.disabled || false,
        };
    });
    return appUsers;
}


// This function updates a user's data in the 'users' collection
export async function updateUser(uid: string, data: Partial<{ role: UserRole, disabled: boolean }>) {
    const userRef = doc(firestore, 'users', uid);
    const userDoc = await getDoc(userRef);
    const oldData = userDoc.data();

    await updateDoc(userRef, data);

    if (data.role && data.role !== oldData?.role) {
        await addAuditLog('UPDATE', 'User Management', `Changed role for user ${oldData?.displayName} (${uid}) to "${data.role}"`);
    }
    if (data.disabled !== undefined && data.disabled !== oldData?.disabled) {
        const action = data.disabled ? 'Disabled' : 'Enabled';
        await addAuditLog('UPDATE', 'User Management', `${action} account for user ${oldData?.displayName} (${uid})`);
    }
}

// When a new user registers, we need to create their document in the `users` collection.
export async function onNewUserCreate(uid: string, email: string | null, displayName: string | null, role: UserRole) {
    const userRef = doc(firestore, 'users', uid);
    await setDoc(userRef, {
        email,
        displayName,
        role,
        disabled: false
    });
    await addAuditLog('CREATE', 'User Management', `Created new user: ${displayName} (${email}) with role "${role}"`);
}
