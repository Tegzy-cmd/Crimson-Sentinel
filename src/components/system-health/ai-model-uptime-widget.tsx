
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Icons } from "../icons";

type ModelStatus = 'Online' | 'Degraded' | 'Offline';

type AIModelUptimeWidgetProps = {
    status: ModelStatus;
    uptime: number;
    cpuData: { value: number }[];
    memoryData: { value: number }[];
};

const statusConfig = {
    Online: {
        glowClass: "shadow-[0_0_15px] shadow-green-500/80",
        textClass: "text-green-400",
        badgeVariant: "default",
        badgeClass: "bg-green-500/20 text-green-400 border-green-500/30",
    },
    Degraded: {
        glowClass: "shadow-[0_0_15px] shadow-yellow-500/80",
        textClass: "text-yellow-400",
        badgeVariant: "secondary",
        badgeClass: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    },
    Offline: {
        glowClass: "shadow-[0_0_15px] shadow-red-500/80",
        textClass: "text-red-500",
        badgeVariant: "destructive",
        badgeClass: "bg-red-500/20 text-red-400 border-red-500/30",
    }
};

const Chart = ({ data, color }: { data: { value: number }[], color: string }) => (
    <ResponsiveContainer width="100%" height={40}>
        <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
            <defs>
                <linearGradient id={`color-${color}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
                    <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
            </defs>
            <Area
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                fill={`url(#color-${color})`}
                isAnimationActive={false}
            />
        </AreaChart>
    </ResponsiveContainer>
);

export function AIModelUptimeWidget({ status, uptime, cpuData, memoryData }: AIModelUptimeWidgetProps) {
    const config = statusConfig[status];
    const circumference = 2 * Math.PI * 45; // 2 * pi * r

    return (
        <Card className="bg-card/80 backdrop-blur-sm border-primary/20 h-full font-mono">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-heading flex items-center gap-2">
                    <Icons.cpu className="text-primary" />
                    AI Model Status
                </CardTitle>
                <Badge variant="outline" className={cn("transition-colors", config.badgeClass)}>{status}</Badge>
            </CardHeader>
            <CardContent className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="flex flex-col items-center justify-center">
                    <div className="relative w-40 h-40">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            {/* Background circle */}
                            <circle
                                className="text-muted/30"
                                strokeWidth="8"
                                stroke="currentColor"
                                fill="transparent"
                                r="45"
                                cx="50"
                                cy="50"
                            />
                            {/* Progress circle */}
                            <motion.circle
                                className={config.textClass}
                                strokeWidth="8"
                                strokeDasharray={circumference}
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="transparent"
                                r="45"
                                cx="50"
                                cy="50"
                                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                                initial={{ strokeDashoffset: circumference }}
                                animate={{ strokeDashoffset: circumference - (uptime / 100) * circumference }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                            />
                        </svg>
                        <motion.div
                            className={cn("absolute inset-0 flex flex-col items-center justify-center text-3xl font-bold", config.textClass)}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            {uptime.toFixed(1)}<span className="text-base font-medium">%</span>
                        </motion.div>
                    </div>
                     <p className="mt-2 text-sm text-muted-foreground">Uptime (24h)</p>
                </div>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between items-baseline">
                            <h4 className="text-sm font-semibold text-muted-foreground">CPU Usage</h4>
                            <p className="font-bold text-lg text-primary">{cpuData[cpuData.length - 1].value}%</p>
                        </div>
                        <Chart data={cpuData} color="hsl(var(--primary))" />
                    </div>
                    <div>
                        <div className="flex justify-between items-baseline">
                            <h4 className="text-sm font-semibold text-muted-foreground">Memory Usage</h4>
                            <p className="font-bold text-lg text-primary">{memoryData[memoryData.length - 1].value}%</p>
                        </div>
                        <Chart data={memoryData} color="hsl(var(--chart-2))" />
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold text-muted-foreground mb-2">Model Name</h4>
                        <p className="font-bold text-lg text-primary">Gemini 1.5 Flash</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
