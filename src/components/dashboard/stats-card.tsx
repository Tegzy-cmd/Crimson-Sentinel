import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from 'lucide-react';
import { cva, type VariantProps } from "class-variance-authority";

const colorVariants = cva("transition-colors", {
  variants: {
    color: {
      primary: "text-primary",
      secondary: "text-muted-foreground",
      accent: "text-accent",
      destructive: "text-destructive",
    },
  },
  defaultVariants: {
    color: "primary",
  }
});

type StatsCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
  description: string;
  color?: VariantProps<typeof colorVariants>["color"];
};


export function StatsCard({ title, value, icon: Icon, description, color }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={cn("h-4 w-4 text-muted-foreground", color && colorVariants({ color }))} />
      </CardHeader>
      <CardContent>
        <div className={cn("text-2xl font-bold", color && colorVariants({ color }))}>{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
