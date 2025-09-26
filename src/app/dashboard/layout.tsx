

'use client';

import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { useFirebase } from "@/firebase/provider";
import { useAuthState } from 'react-firebase-hooks/auth';
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { getUserRole } from "@/firebase/users";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { auth: firebaseAuth } = useFirebase();
  const [authUser, loading, error] = useAuthState(firebaseAuth);
  const { setUser, setRole } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !authUser) {
      router.push('/');
    }
    if (authUser) {
      setUser(authUser);
      // Fetch user role from Firestore
      const fetchRole = async () => {
        const role = await getUserRole(authUser.uid);
        if (role) {
          setRole(role);
        }
      };
      fetchRole();
    }
  }, [authUser, loading, router, setUser, setRole]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    // Handle error state, maybe redirect to an error page
    router.push('/');
    return null;
  }
  
  if (!authUser) {
    // This is a fallback while redirecting
    return null;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <DashboardSidebar />
        </Sidebar>
        <SidebarInset className="flex flex-col">
          <DashboardHeader />
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
