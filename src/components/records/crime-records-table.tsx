'use client';

import * as React from 'react';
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
import { crimeReports as allCrimeReports } from '@/lib/data';
import { CrimeReport } from '@/lib/types';
import { Eye, Search, X, Calendar, MapPin, BadgeInfo, FileDigit, Copy, Pencil } from 'lucide-react';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { formatDate, cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { cva } from 'class-variance-authority';
import { Label } from '../ui/label';

const statusVariants = cva("", {
  variants: {
    status: {
      'Open': 'bg-destructive/20 text-destructive border-destructive/30',
      'Under Investigation': 'bg-accent/20 text-accent border-accent/30',
      'Closed': 'bg-secondary text-secondary-foreground border-secondary/30',
    },
  },
});

const statuses: CrimeReport['status'][] = ['Open', 'Under Investigation', 'Closed'];

export function CrimeRecordsTable() {
  const [crimeReports, setCrimeReports] = React.useState<CrimeReport[]>(allCrimeReports);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [crimeTypeFilter, setCrimeTypeFilter] = React.useState('all');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedReport, setSelectedReport] = React.useState<CrimeReport | null>(null);
  const { toast } = useToast();
  const reportsPerPage = 7;

  const filteredReports = React.useMemo(() => {
    return crimeReports.filter((report) => {
      const searchMatch =
        report.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.location.toLowerCase().includes(searchTerm.toLowerCase());
      const statusMatch = statusFilter === 'all' || report.status === statusFilter;
      const crimeTypeMatch = crimeTypeFilter === 'all' || report.crimeType === crimeTypeFilter;
      return searchMatch && statusMatch && crimeTypeMatch;
    });
  }, [searchTerm, statusFilter, crimeTypeFilter, crimeReports]);
  
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * reportsPerPage,
    currentPage * reportsPerPage
  );

  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);
  
  const crimeTypes = Array.from(new Set(allCrimeReports.map(r => r.crimeType)));
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard!",
      description: "The evidence hash has been copied.",
    });
  };

  const handleStatusChange = (caseId: string, newStatus: CrimeReport['status']) => {
    // In a real app, this would be an API call.
    // For now, we simulate the update locally.
    setCrimeReports(prevReports => 
      prevReports.map(report => 
        report.caseId === caseId ? { ...report, status: newStatus } : report
      )
    );
    setSelectedReport(prevReport => 
        prevReport && prevReport.caseId === caseId ? { ...prevReport, status: newStatus } : prevReport
    );
    toast({
      title: 'Status Updated',
      description: `Case ${caseId} status changed to ${newStatus}.`,
    });
  };


  return (
    <>
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Crime Records</CardTitle>
        <CardDescription>
          Search, filter, and review all crime reports.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by case ID, location..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            <Select value={crimeTypeFilter} onValueChange={setCrimeTypeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Crime Types</SelectItem>
                {crimeTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                 {statuses.map(status => <SelectItem key={status} value={status}>{status}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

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
              {paginatedReports.length > 0 ? (
                paginatedReports.map((report: CrimeReport) => (
                  <TableRow key={report.caseId}>
                    <TableCell className="font-medium">{report.caseId}</TableCell>
                    <TableCell className="hidden sm:table-cell">{report.crimeType}</TableCell>
                    <TableCell className="hidden md:table-cell">{report.location}</TableCell>
                    <TableCell className="hidden lg:table-cell">{formatDate(report.date)}</TableCell>
                    <TableCell>
                       <Badge variant="outline" className={cn(statusVariants({ status: report.status }))}>
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => setSelectedReport(report)}>
                        <Eye className="h-4 w-4" />
                        <span className="sr-only">View Details</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No results found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-between sm:justify-end space-x-2 py-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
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
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
        </div>
      </CardContent>
    </Card>

    {selectedReport && (
        <Dialog open={!!selectedReport} onOpenChange={(open) => !open && setSelectedReport(null)}>
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle className="font-headline text-2xl">Case Details: {selectedReport.caseId}</DialogTitle>
                    <DialogDescription>
                        Full report for {selectedReport.crimeType}.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4 text-sm max-h-[70vh] overflow-y-auto pr-6">
                    {/* Key Info Section */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 border-b pb-4">
                        <div className="flex items-start gap-3">
                            <Calendar className="h-5 w-5 text-muted-foreground mt-1" />
                            <div>
                                <p className="font-semibold">Date</p>
                                <p className="text-muted-foreground">{formatDate(selectedReport.date)}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <MapPin className="h-5 w-5 text-muted-foreground mt-1" />
                            <div>
                                <p className="font-semibold">Location</p>
                                <p className="text-muted-foreground">{selectedReport.location}, {selectedReport.city}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                             <BadgeInfo className="h-5 w-5 text-muted-foreground mt-1" />
                            <div>
                                <p className="font-semibold">Current Status</p>
                                <Badge variant="outline" className={cn(statusVariants({ status: selectedReport.status }))}>{selectedReport.status}</Badge>
                            </div>
                        </div>
                    </div>

                    {/* Status Update Section */}
                    <div className='space-y-2'>
                        <Label htmlFor="status-update" className='flex items-center gap-2 font-semibold text-base'><Pencil className='h-4 w-4' />Update Case Status</Label>
                        <Select 
                            value={selectedReport.status}
                            onValueChange={(newStatus: CrimeReport['status']) => handleStatusChange(selectedReport.caseId, newStatus)}
                        >
                            <SelectTrigger id="status-update" className="w-full sm:w-[240px]">
                                <SelectValue placeholder="Change status..." />
                            </SelectTrigger>
                            <SelectContent>
                                {statuses.map(status => (
                                    <SelectItem key={status} value={status}>{status}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Description Section */}
                    <div className="space-y-2">
                        <h4 className="font-semibold text-base">Incident Description</h4>
                        <p className="bg-muted/50 p-3 rounded-md text-muted-foreground">{selectedReport.description}</p>
                    </div>
                    {/* Parties Involved Section */}
                    <div className="space-y-3">
                        <h4 className="font-semibold text-base">Parties Involved</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <h5 className="font-medium mb-2">Suspects</h5>
                                {selectedReport.suspects.length > 0 && selectedReport.suspects[0] !== 'Unknown' ? (
                                  <ul className="list-disc list-inside text-muted-foreground bg-muted/50 p-3 rounded-md">
                                    {selectedReport.suspects.map(s => <li key={s}>{s}</li>)}
                                  </ul>
                                ) : <p className="text-muted-foreground italic">No suspects identified.</p>}
                            </div>
                             <div>
                                <h5 className="font-medium mb-2">Victims</h5>
                                 {selectedReport.victims.length > 0 && selectedReport.victims[0] !== 'N/A' ? (
                                  <ul className="list-disc list-inside text-muted-foreground bg-muted/50 p-3 rounded-md">
                                      {selectedReport.victims.map(v => <li key={v}>{v}</li>)}
                                  </ul>
                                 ) : <p className="text-muted-foreground italic">No victims recorded.</p>}
                            </div>
                        </div>
                    </div>
                    {/* Evidence Section */}
                    <div className="space-y-3">
                        <h4 className="font-semibold text-base">Evidence on Record (Immutable Ledger)</h4>
                        {selectedReport.evidence.length > 0 ? (
                            <ul className="space-y-2">
                                {selectedReport.evidence.map(e => (
                                    <li key={e.id} className="flex flex-col sm:flex-row justify-between sm:items-center bg-muted/50 p-3 rounded-md gap-2">
                                        <div className="flex items-center gap-2">
                                            <FileDigit className="h-5 w-5 text-primary flex-shrink-0" />
                                            <span className="font-medium">{e.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground pl-7 sm:pl-0">
                                            <span className="truncate" title={e.hash}>{e.hash}</span>
                                            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyToClipboard(e.hash)}>
                                                <Copy className="h-3 w-3" />
                                                <span className="sr-only">Copy hash</span>
                                            </Button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-muted-foreground italic bg-muted/50 p-3 rounded-md">No evidence recorded for this case.</p>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )}
    </>
  );
}

    