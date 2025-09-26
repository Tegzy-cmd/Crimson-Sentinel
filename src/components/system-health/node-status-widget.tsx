
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence, motion } from "framer-motion";
import { Icons } from "../icons";

export type Node = {
    id: string;
    region: string;
    status: 'Synced' | 'Lagging' | 'Offline';
    blocksBehind: number;
    lastSync: string;
};

type NodeStatusWidgetProps = {
    nodes: Node[];
};

const StatusIndicator = ({ status }: { status: Node['status'] }) => {
    const baseClass = "h-3 w-3 rounded-full";
    switch (status) {
        case 'Synced':
            return (
                <motion.div
                    className={`${baseClass} bg-green-500`}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{ boxShadow: '0 0 8px rgba(34, 197, 94, 0.8)' }}
                />
            );
        case 'Lagging':
            return (
                <motion.div
                    className={`${baseClass} bg-yellow-400`}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                    style={{ boxShadow: '0 0 8px rgba(252, 211, 77, 0.8)' }}
                />
            );
        case 'Offline':
            return <div className={`${baseClass} bg-red-500`} style={{ boxShadow: '0 0 8px rgba(239, 68, 68, 0.7)' }} />;
        default:
            return <div className={`${baseClass} bg-gray-500`} />;
    }
};

export function NodeStatusWidget({ nodes }: NodeStatusWidgetProps) {
    return (
        <Card className="bg-card/80 backdrop-blur-sm border-primary/20 font-mono">
            <CardHeader>
                <CardTitle className="text-lg font-heading flex items-center gap-2">
                    <Icons.server className="text-primary" />
                    Node Sync Status
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <AnimatePresence>
                        {nodes.map(node => (
                            <motion.div
                                key={node.id}
                                layout
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="p-3 rounded-lg bg-muted/50"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <StatusIndicator status={node.status} />
                                        <div>
                                            <p className="font-bold text-foreground">{node.id}</p>
                                            <p className="text-xs text-muted-foreground">{node.region}</p>
                                        </div>
                                    </div>
                                     <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <div className="text-right">
                                                    <p className="font-semibold text-sm">{node.status}</p>
                                                    {node.status === 'Lagging' && (
                                                        <p className="text-xs text-yellow-400">{node.blocksBehind} blocks behind</p>
                                                    )}
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Last Sync: {new Date(node.lastSync).toLocaleString()}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </div>
                                {node.status === 'Lagging' && (
                                    <Progress 
                                        value={100 - (node.blocksBehind / 10)} 
                                        className="h-1 mt-2" 
                                        indicatorClassName="bg-yellow-400"
                                    />
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}

declare module "@/components/ui/progress" {
    interface ProgressProps {
        indicatorClassName?: string;
    }
}
