import { StatsCard } from "@/components/dashboard/stats-card";
import { CrimeTrendsChart } from "@/components/dashboard/crime-trends-chart";
import { CrimeHotspotsChart } from "@/components/dashboard/crime-hotspots-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { FileText, ShieldCheck, BarChart, Users } from "lucide-react";
import { crimeReports } from "@/lib/data";

export default function DashboardPage() {
  const totalReports = crimeReports.length;
  const openCases = crimeReports.filter(r => r.status === 'Open' || r.status === 'Under Investigation').length;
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
          icon={ShieldCheck}
          description="Cases under investigation" 
          color="text-yellow-500"
        />
        <StatsCard 
          title="Closed Cases" 
          value={closedCases.toString()} 
          icon={BarChart} 
          description="Successfully resolved cases"
          color="text-green-500"
        />
        <StatsCard 
          title="Repeat Offenders" 
          value="3" 
          icon={Users} 
          description="Suspects with multiple cases"
          color="text-red-500"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3">
          <CrimeTrendsChart />
        </div>
        <div className="xl:col-span-2">
          <CrimeHotspotsChart />
        </div>
      </div>
      
      <div>
        <RecentActivity />
      </div>
    </div>
  );
}
