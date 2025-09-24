"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { crimeReports } from "@/lib/data"
import { ChartTooltipContent } from "@/components/ui/chart"

const chartData = crimeReports.reduce((acc, report) => {
  const month = new Date(report.date).toLocaleString('default', { month: 'short' });
  const existingMonth = acc.find(item => item.name === month);
  if (existingMonth) {
    existingMonth.total++;
  } else {
    acc.push({ name: month, total: 1 });
  }
  return acc;
}, [] as { name: string; total: number }[]).reverse();


export function CrimeTrendsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Crime Trends</CardTitle>
        <CardDescription>Number of reported crimes per month</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis
              dataKey="name"
              stroke="hsl(var(--foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
             <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} content={<ChartTooltipContent />} />
            <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
