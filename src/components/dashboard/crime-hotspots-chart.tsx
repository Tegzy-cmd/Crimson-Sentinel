
"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { CrimeReport } from "@/lib/types";
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const chartConfig = {
  total: {
    label: "Total",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

type CrimeHotspotsChartProps = {
  reports: CrimeReport[];
}

export function CrimeHotspotsChart({ reports }: CrimeHotspotsChartProps) {
  const chartData = reports.reduce((acc, report) => {
    const city = report.city;
    const existingCity = acc.find(item => item.name === city);
    if (existingCity) {
      existingCity.total++;
    } else {
      acc.push({ name: city, total: 1 });
    }
    return acc;
  }, [] as { name: string; total: number }[]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading">Crime Hotspots</CardTitle>
        <CardDescription>Crime frequency by city</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart data={chartData} layout="vertical" accessibilityLayer>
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
            <Bar dataKey="total" fill="var(--color-total)" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
