
'use client';

import { useEffect, useState } from 'react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { NodeStatusWidget, type Node } from './node-status-widget';
import { BlockchainIntegrityWidget } from './blockchain-integrity-widget';
import { AIModelUptimeWidget } from './ai-model-uptime-widget';

const initialNodes: Node[] = [
    { id: 'node-us-central-1a', region: 'us-central-1', status: 'Synced', blocksBehind: 0, lastSync: new Date().toISOString() },
    { id: 'node-eu-west-2b', region: 'eu-west-2', status: 'Synced', blocksBehind: 0, lastSync: new Date().toISOString() },
    { id: 'node-asia-south-1c', region: 'asia-south-1', status: 'Lagging', blocksBehind: 8, lastSync: new Date(Date.now() - 50000).toISOString() },
    { id: 'node-sa-east-1a', region: 'sa-east-1', status: 'Synced', blocksBehind: 0, lastSync: new Date().toISOString() },
    { id: 'node-ap-southeast-2a', region: 'ap-southeast-2', status: 'Offline', blocksBehind: 152, lastSync: new Date(Date.now() - 300000).toISOString() },
];

const generateChartData = (length: number, variance: number, start: number) => {
    let lastValue = start;
    return Array.from({ length }, () => {
        lastValue += (Math.random() - 0.5) * variance;
        lastValue = Math.max(0, Math.min(100, lastValue));
        return { value: lastValue };
    });
};

export function SystemHealthClient() {
    const [nodes, setNodes] = useState<Node[]>(initialNodes);
    const [ledgerSize, setLedgerSize] = useState(256.42);
    const [isAlert, setIsAlert] = useState(false);

    const [cpuData, setCpuData] = useState(generateChartData(30, 8, 30));
    const [memoryData, setMemoryData] = useState(generateChartData(30, 5, 55));
    const [uptime, setUptime] = useState(99.9);
    
    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate node status changes
            setNodes(prevNodes => prevNodes.map(node => {
                if (node.status === 'Lagging') {
                    const newBlocksBehind = Math.max(0, node.blocksBehind - Math.floor(Math.random() * 3));
                    return {
                        ...node,
                        blocksBehind: newBlocksBehind,
                        status: newBlocksBehind === 0 ? 'Synced' : 'Lagging',
                        lastSync: new Date().toISOString(),
                    };
                }
                // Randomly make a node lag
                if (node.status === 'Synced' && Math.random() < 0.05) {
                    return { ...node, status: 'Lagging', blocksBehind: 10 };
                }
                return node;
            }));

            // Simulate ledger size growth
            setLedgerSize(prev => prev + Math.random() * 0.01);
            
            // Simulate AI model metrics
            setCpuData(prev => [...prev.slice(1), { value: Math.max(10, Math.min(90, prev[prev.length - 1].value + (Math.random() - 0.5) * 10)) }]);
            setMemoryData(prev => [...prev.slice(1), { value: Math.max(40, Math.min(70, prev[prev.length - 1].value + (Math.random() - 0.5) * 5)) }]);
            setUptime(prev => Math.min(100, prev + (Math.random() > 0.99 ? -0.1 : 0.001)));

            // Randomly trigger an integrity alert for demonstration
            if (Math.random() > 0.95) {
                setIsAlert(true);
                setTimeout(() => setIsAlert(false), 5000); // Alert lasts for 5 seconds
            }

        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-6">
            <Card className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground">
                <CardHeader>
                    <CardTitle className="font-heading text-2xl">System Health Monitor</CardTitle>
                    <CardDescription className="text-primary-foreground/80">
                        Real-time status of blockchain nodes, ledger integrity, and AI model performance.
                    </CardDescription>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <NodeStatusWidget nodes={nodes} />
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <BlockchainIntegrityWidget
                        blocksVerified={100}
                        hashMismatch={isAlert ? 1 : 0}
                        ledgerSize={ledgerSize}
                        isAlert={isAlert}
                    />
                    <AIModelUptimeWidget
                        status={uptime < 99 ? 'Degraded' : 'Online'}
                        uptime={uptime}
                        cpuData={cpuData}
                        memoryData={memoryData}
                    />
                </div>
            </div>
        </div>
    );
}
