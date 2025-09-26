
'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getCrimeReports, updateCrimeReportStatus } from '@/firebase/service';
import type { CrimeReport } from '@/lib/types';
import { Eye, Search } from 'lucide-react';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { cva } from 'class-variance-authority';
import { Skeleton } from '@/components/ui/skeleton';
import { DecryptingAnimation } from './decrypting-animation';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '@/hooks/use-auth';
import { checkRole } from '@/lib/roles';


const statusVariants = cva('font-semibold', {
  variants: {
    status: {
      Open: 'bg-destructive/20 text-destructive border-destructive/30',
      'Under Investigation': 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30',
      Closed: 'bg-green-400/20 text-green-400 border-green-400/30',
    },
  },
});

const statuses: CrimeReport['status'][] = [
  'Open',
  'Under Investigation',
  'Closed',
];

function CrimeRecordsTableInternal() {
  const searchParams = useSearchParams();
  const [allCrimeReports, setAllCrimeReports] = React.useState<CrimeReport[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [crimeTypeFilter, setCrimeTypeFilter] = React.useState('all');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedReport, setSelectedReport] = React.useState<CrimeReport | null>(null);
  const [dialogLoading, setDialogLoading] = React.useState(false);
  const { toast } = useToast();
  const reportsPerPage = 7;
  const { role } = useAuth();

  const canUpdateStatus = checkRole(role, ['Administrator', 'Command', 'Investigator']);

  const openDialog = React.useCallback((report: CrimeReport) => {
    setSelectedReport(report);
    setDialogLoading(true);
    // simulate data fetch delay
    setTimeout(() => setDialogLoading(false), 10000);
  }, []);

  React.useEffect(() => {
    const fetchReports = async () => {
        try {
            const reports = await getCrimeReports();
            setAllCrimeReports(reports);

            // Check for query param to auto-open a report
            const viewCaseId = searchParams.get('view');
            if (viewCaseId) {
                const reportToView = reports.find(r => r.caseId === viewCaseId);
                if (reportToView) {
                    openDialog(reportToView);
                }
            }
        } catch (error) {
            toast({
                title: 'Error Fetching Reports',
                description: 'Could not load crime reports from the database.',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    fetchReports();
  }, [toast, searchParams, openDialog]);

  const handleStatusChange = async (report: CrimeReport | null, newStatus: CrimeReport['status']) => {
    if (!report || !canUpdateStatus) return;

    const originalStatus = report.status;
    const updatedReport = { ...report, status: newStatus };
    
    // Update UI optimistically
    setSelectedReport(updatedReport);
    setAllCrimeReports(prevReports => 
      prevReports.map(r => r.caseId === report.caseId ? updatedReport : r)
    );

    try {
        await updateCrimeReportStatus(report.caseId, newStatus);
        toast({
          title: "Status Updated",
          description: `Case ${report.caseId} has been updated to "${newStatus}".`,
        });
    } catch (error) {
        // Revert UI on failure
        toast({
            title: 'Update Failed',
            description: 'Could not update the report status in the database.',
            variant: 'destructive',
        });
        const revertedReport = { ...report, status: originalStatus };
        setSelectedReport(revertedReport);
        setAllCrimeReports(prevReports =>
            prevReports.map(r => r.caseId === report.caseId ? revertedReport : r)
        );
    }
  };

  const crimeTypes = Array.from(new Set(allCrimeReports.map(r => r.crimeType as string)));

  const filteredReports = allCrimeReports.filter((report) => {
    const searchMatch =
      report.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase());
    const statusMatch =
      statusFilter === 'all' || report.status === statusFilter;
    const crimeTypeMatch =
      crimeTypeFilter === 'all' || report.crimeType === crimeTypeFilter;
    return searchMatch && statusMatch && crimeTypeMatch;
  });

  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * reportsPerPage,
    currentPage * reportsPerPage
  );

  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);


  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-heading">Crime Records</CardTitle>
          <CardDescription>
            Search, filter, and review all crime reports from the live database.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by case ID, location..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="flex flex-wrap sm:flex-nowrap gap-2">
              <Select
                value={crimeTypeFilter}
                onValueChange={setCrimeTypeFilter}
                disabled={loading || crimeTypes.length === 0}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Crime Types</SelectItem>
                  {crimeTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
                disabled={loading}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Case ID</TableHead>
                  <TableHead className="hidden sm:table-cell">Crime Type</TableHead>
                  <TableHead className="hidden md:table-cell">Location</TableHead>
                  <TableHead className="hidden lg:table-cell">Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading
                  ? Array.from({ length: reportsPerPage }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                        <TableCell className="hidden sm:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                        <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-32" /></TableCell>
                        <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-28" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                        <TableCell className="text-right"><Skeleton className="h-8 w-8 rounded-md" /></TableCell>
                      </TableRow>
                    ))
                  : paginatedReports.map((report) => (
                      <TableRow key={report.caseId}>
                        <TableCell className="font-medium">{report.caseId}</TableCell>
                        <TableCell className="hidden sm:table-cell">{report.crimeType}</TableCell>
                        <TableCell className="hidden md:table-cell">{report.location}</TableCell>
                        <TableCell className="hidden lg:table-cell">{new Date(report.date).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={cn(statusVariants({ status: report.status }))}
                          >
                            {report.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => openDialog(report)}>
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">View Details</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {!loading && (
            <div className="flex items-center justify-between sm:justify-end space-x-2 py-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Case Details Dialog */}
      {selectedReport && (
        <Dialog open={!!selectedReport} onOpenChange={(open) => !open && setSelectedReport(null)}>
          <DialogContent className={cn("sm:max-w-3xl min-h-[400px] flex flex-col", dialogLoading && "bg-background p-0 border-0")}>
            <AnimatePresence>
                {dialogLoading ? (
                    <DecryptingAnimation />
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col h-full"
                    >
                        <DialogHeader className="px-6 pt-6">
                        <DialogTitle className="font-heading text-2xl">
                            Case Details: {selectedReport.caseId}
                        </DialogTitle>
                        <DialogDescription>
                            Full report for {selectedReport.crimeType}.
                        </DialogDescription>
                        </DialogHeader>

                        <div className="grid gap-6 py-4 px-6 text-sm flex-1 overflow-y-auto">
                            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                                <div>
                                <p className="font-semibold mb-1">Date</p>
                                <p className="text-muted-foreground">{new Date(selectedReport.date).toLocaleString()}</p>
                                </div>
                                <div>
                                <p className="font-semibold mb-1">Location</p>
                                <p className="text-muted-foreground">{selectedReport.location}</p>
                                </div>
                                <div>
                                <p className="font-semibold mb-1">Current Status</p>
                                <Badge variant="outline" className={cn(statusVariants({ status: selectedReport.status }))}>
                                    {selectedReport.status}
                                </Badge>
                                </div>
                                {canUpdateStatus && (
                                    <div>
                                        <p className="font-semibold mb-1">Update Status</p>
                                        <Select
                                        value={selectedReport.status}
                                        onValueChange={(newStatus: CrimeReport['status']) => handleStatusChange(selectedReport, newStatus)}
                                        >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Change status..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {statuses.map((status) => (
                                            <SelectItem key={status} value={status}>
                                                {status}
                                            </SelectItem>
                                            ))}
                                        </SelectContent>
                                        </Select>
                                    </div>
                                )}
                            </div>
                            <div>
                                <p className="font-semibold mt-2">Description:</p>
                                <p className="text-muted-foreground whitespace-pre-wrap">{selectedReport.description}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}


export function CrimeRecordsTable() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <CrimeRecordsTableInternal />
        </React.Suspense>
    )
}
