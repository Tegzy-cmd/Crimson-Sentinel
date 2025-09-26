
'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Case = {
    id: string;
    title: string;
    crimeType: string;
    officer: string;
    status: 'Pending' | 'Active' | 'Solved';
};

const mockCases: Case[] = [
    { id: 'C-101', title: 'Robbery at Victoria Island', crimeType: 'Robbery', officer: 'Det. Adebayo', status: 'Pending' },
    { id: 'C-102', title: 'Fraudulent transaction reported', crimeType: 'Fraud', officer: 'Det. Okoro', status: 'Pending' },
    { id: 'C-103', title: 'Assault near National Stadium', crimeType: 'Assault', officer: 'Det. Silva', status: 'Active' },
    { id: 'C-104', title: 'Burglary at 5th Ave', crimeType: 'Burglary', officer: 'Det. Mills', status: 'Active' },
    { id: 'C-105', title: 'Vandalism case solved', crimeType: 'Vandalism', officer: 'Det. Ibrahim', status: 'Solved' },
];

const columns: Case['status'][] = ['Pending', 'Active', 'Solved'];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const columnVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

const caseCardVariants = {
    hover: { scale: 1.03, transition: { duration: 0.2 } },
};

const CaseCard = ({ caseItem }: { caseItem: Case }) => (
    <motion.div variants={caseCardVariants} whileHover="hover">
        <Card className="bg-muted/50 border-muted-foreground/20 hover:border-primary/50 transition-colors">
            <CardHeader className="p-4">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-base font-semibold">{caseItem.title}</CardTitle>
                    <Badge variant="secondary">{caseItem.id}</Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-sm">
                <p><strong>Crime:</strong> {caseItem.crimeType}</p>
                <p className="text-muted-foreground"><strong>Officer:</strong> {caseItem.officer}</p>
            </CardContent>
        </Card>
    </motion.div>
);

export function InvestigationsBoard() {
    return (
        <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {columns.map(status => {
                const casesInColumn = mockCases.filter(c => c.status === status);
                return (
                    <motion.div key={status} variants={columnVariants}>
                        <div className="flex flex-col h-full bg-card rounded-lg border p-4 space-y-4">
                            <div className="flex justify-between items-center">
                                <h2 className="font-heading text-lg font-semibold">{status}</h2>
                                <Badge className="bg-primary/20 text-primary-foreground hover:bg-primary/30">
                                    {casesInColumn.length}
                                </Badge>
                            </div>
                            <div className="space-y-3 overflow-y-auto">
                                {casesInColumn.map(caseItem => (
                                    <CaseCard key={caseItem.id} caseItem={caseItem} />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </motion.div>
    );
}
