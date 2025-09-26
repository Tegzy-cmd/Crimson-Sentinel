

'use client';

import { useAuth } from '@/hooks/use-auth';
import type { UserRole } from '@/lib/types';

import { AdminDashboard } from '@/components/dashboard/role-dashboards/admin-dashboard';
import { InvestigatorDashboard } from '@/components/dashboard/role-dashboards/investigator-dashboard';
import { ForensicsDashboard } from '@/components/dashboard/role-dashboards/forensics-dashboard';
import { CommandDashboard } from '@/components/dashboard/role-dashboards/command-dashboard';
import { ClerkDashboard } from '@/components/dashboard/role-dashboards/clerk-dashboard';
import { AuditorDashboard } from '@/components/dashboard/role-dashboards/auditor-dashboard';
import { Skeleton } from '@/components/ui/skeleton';

const dashboardComponents: Record<UserRole, React.ComponentType> = {
    'Administrator': AdminDashboard,
    'Investigator': InvestigatorDashboard,
    'Forensics Officer': ForensicsDashboard,
    'Command': CommandDashboard,
    'Clerk': ClerkDashboard,
    'Auditor': AuditorDashboard,
};

export default function DashboardPage() {
  const { role } = useAuth();
  const DashboardComponent = role ? dashboardComponents[role] : null;

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {DashboardComponent ? <DashboardComponent /> : (
        <div className="space-y-6">
          <Skeleton className="h-32" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-24" />
            <Skeleton className="h-24" />
            <Skeleton className="h-24" />
          </div>
        </div>
      )}
    </div>
  );
}
