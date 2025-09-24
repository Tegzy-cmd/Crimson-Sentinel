
"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { crimeReports } from "@/lib/data"
import { ChartTooltipContent } from "@/components/ui/chart"

const chartData = crimeReports.reduce((acc, report) => {
  const city = report.city;
  const existingCity = acc.find(item => item.name === city);
  if (existingCity) {
    existingCity.total++;
  } else {
    acc.push({ name: city, total: 1 });
  }
  return acc;
}, [] as { name: string; total: number }[]);


export function CrimeHotspotsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Crime Hotspots</CardTitle>
        <CardDescription>Crime frequency by city</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} layout="vertical">
            <XAxis type="number" hide />
            <YAxis
              dataKey="name"
              type="category"
              stroke="hsl(var(--foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={80}
            />
             <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} content={<ChartTooltipContent />} />
            <Bar dataKey="total" fill="hsl(var(--accent))" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
