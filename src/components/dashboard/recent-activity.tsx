import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { FileText, ShieldAlert } from "lucide-react";
import { Badge } from "../ui/badge";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { CrimeReport } from "@/lib/types";

const statusVariants = cva("font-semibold", {
  variants: {
    status: {
      'Open': 'bg-destructive/20 text-destructive border-destructive/30',
      'Under Investigation': 'bg-accent/20 text-accent-foreground border-accent/30',
      'Closed': 'bg-secondary text-secondary-foreground border-secondary/30',
    },
  },
});

type RecentActivityProps = {
  reports: CrimeReport[];
}

export function RecentActivity({ reports }: RecentActivityProps) {
  const recentReports = reports
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading">Recent Activity</CardTitle>
        <CardDescription>
          Overview of the latest crime reports filed.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {recentReports.map((report) => (
          <div key={report.caseId} className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-4">
              <Avatar className="h-10 w-10">
                 <AvatarFallback>
                    {report.crimeType === 'Assault' ? <ShieldAlert className="h-5 w-5"/> : <FileText className="h-5 w-5"/>}
                 </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium leading-none">
                  New Report: {report.crimeType}
                </p>
                <p className="text-sm text-muted-foreground">{report.location}</p>
              </div>
            </div>
             <div className="flex flex-col items-end">
                <p className="text-sm font-medium">{report.caseId}</p>
                <Badge variant="outline" className={cn("mt-1", statusVariants({ status: report.status }))}>
                  {report.status}
                </Badge>
             </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
