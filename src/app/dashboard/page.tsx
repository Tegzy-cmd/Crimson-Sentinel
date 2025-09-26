
'use client';

import { useAuth } from '@/hooks/use-auth';
import type { UserRole } from '@/lib/types';

import { AdminDashboard } from '@/components/dashboard/role-dashboards/admin-dashboard';
import { InvestigatorDashboard } from '@/components/dashboard/role-dashboards/investigator-dashboard';
import { ForensicsDashboard } from '@/components/dashboard/role-dashboards/forensics-dashboard';
import { CommandDashboard } from '@/components/dashboard/role-dashboards/command-dashboard';
import { ClerkDashboard } from '@/components/dashboard/role-dashboards/clerk-dashboard';
import { AuditorDashboard } from '@/components/dashboard/role-dashboards/auditor-dashboard';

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
  const DashboardComponent = dashboardComponents[role] || InvestigatorDashboard; // Default to Investigator

  return (
    <div className="space-y-6">
      <DashboardComponent />
    </div>
  );
}
