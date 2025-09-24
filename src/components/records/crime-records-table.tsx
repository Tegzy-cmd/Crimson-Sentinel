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
import { Eye, Search, X } from 'lucide-react';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { formatDate } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';

const statusStyles: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
  'Open': 'destructive',
  'Under Investigation': 'default',
  'Closed': 'secondary',
};

export function CrimeRecordsTable() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [crimeTypeFilter, setCrimeTypeFilter] = React.useState('all');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedReport, setSelectedReport] = React.useState<CrimeReport | null>(null);
  const reportsPerPage = 7;

  const filteredReports = React.useMemo(() => {
    return allCrimeReports.filter((report) => {
      const searchMatch =
        report.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.location.toLowerCase().includes(searchTerm.toLowerCase());
      const statusMatch = statusFilter === 'all' || report.status === statusFilter;
      const crimeTypeMatch = crimeTypeFilter === 'all' || report.crimeType === crimeTypeFilter;
      return searchMatch && statusMatch && crimeTypeMatch;
    });
  }, [searchTerm, statusFilter, crimeTypeFilter]);
  
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * reportsPerPage,
    currentPage * reportsPerPage
  );

  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);
  
  const crimeTypes = Array.from(new Set(allCrimeReports.map(r => r.crimeType)));
  const statuses = Array.from(new Set(allCrimeReports.map(r => r.status)));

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
                      <Badge variant={statusStyles[report.status] || 'default'}>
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
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="font-headline text-2xl">Case Details: {selectedReport.caseId}</DialogTitle>
                    <DialogDescription>
                        Full report for {selectedReport.crimeType} at {selectedReport.location}.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4 text-sm">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2">
                        <div><strong className="font-medium text-muted-foreground">Date:</strong></div>
                        <div>{formatDate(selectedReport.date)}</div>
                        <div><strong className="font-medium text-muted-foreground">Status:</strong></div>
                        <div><Badge variant={statusStyles[selectedReport.status] || 'default'}>{selectedReport.status}</Badge></div>
                        <div><strong className="font-medium text-muted-foreground">City:</strong></div>
                        <div>{selectedReport.city}</div>
                    </div>
                    <div className="space-y-1">
                        <div className="font-medium text-muted-foreground">Description</div>
                        <p className="bg-muted/50 p-3 rounded-md">{selectedReport.description}</p>
                    </div>
                     <div className="space-y-2">
                        <div className="font-medium text-muted-foreground">Involved Parties</div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h4 className="font-semibold">Suspects</h4>
                                <ul className="list-disc list-inside text-muted-foreground">
                                    {selectedReport.suspects.map(s => <li key={s}>{s}</li>)}
                                </ul>
                            </div>
                             <div>
                                <h4 className="font-semibold">Victims</h4>
                                <ul className="list-disc list-inside text-muted-foreground">
                                    {selectedReport.victims.map(v => <li key={v}>{v}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="font-medium text-muted-foreground">Evidence on Record</div>
                        {selectedReport.evidence.length > 0 ? (
                            <ul className="space-y-1 font-mono text-xs">
                                {selectedReport.evidence.map(e => (
                                    <li key={e.id} className="flex justify-between items-center bg-muted/50 p-2 rounded-md">
                                        <span>{e.name}</span>
                                        <span className="text-muted-foreground" title={e.hash}>{e.hash}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-muted-foreground">No evidence recorded for this case.</p>
                        )}
                    </div>
                </div>
                 <DialogClose asChild>
                    <Button type="button" variant="secondary" className="absolute top-4 right-4 !m-0 h-8 w-8 p-0">
                         <X className="h-4 w-4" />
                        <span className="sr-only">Close</span>
                    </Button>
                </DialogClose>
            </DialogContent>
        </Dialog>
    )}
    </>
  );
}
