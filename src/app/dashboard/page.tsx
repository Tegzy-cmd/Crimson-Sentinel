import { StatsCard } from "@/components/dashboard/stats-card";
import { CrimeTrendsChart } from "@/components/dashboard/crime-trends-chart";
import { CrimeHotspotsChart } from "@/components/dashboard/crime-hotspots-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { FileText, ShieldCheck, BarChart, AlertTriangle } from "lucide-react";
import { getCrimeReports } from "@/firebase/service";
import type { CrimeReport } from "@/lib/types";

export default async function DashboardPage() {
  const crimeReports: CrimeReport[] = await getCrimeReports();

  const totalReports = crimeReports.length;
  const openCases = crimeReports.filter(r => r.status === 'Open').length;
  const investigatingCases = crimeReports.filter(r => r.status === 'Under Investigation').length;
  const closedCases = crimeReports.filter(r => r.status === 'Closed').length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Total Reports" 
          value={totalReports.toString()} 
          icon={FileText} 
          description="All crime reports filed" 
        />
        <StatsCard 
          title="Open Cases" 
          value={openCases.toString()} 
          icon={AlertTriangle}
          description="New cases requiring attention" 
          color="destructive"
        />
        <StatsCard 
          title="Under Investigation" 
          value={investigatingCases.toString()} 
          icon={ShieldCheck} 
          description="Cases actively being investigated"
          color="accent"
        />
        <StatsCard 
          title="Closed Cases" 
          value={closedCases.toString()} 
          icon={BarChart} 
          description="Successfully resolved cases"
          color="secondary"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <CrimeTrendsChart reports={crimeReports} />
        </div>
        <div className="xl:col-span-2">
          <CrimeHotspotsChart reports={crimeReports} />
        </div>
      </div>
      
      <div>
        <RecentActivity reports={crimeReports} />
      </div>
    </div>
  );
}
