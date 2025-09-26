'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon, FileUp, CheckCircle, Users, BookUser, File, Loader2 } from 'lucide-react';
import { Calendar } from '../ui/calendar';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { addCrimeReport } from '@/firebase/service';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const formSchema = z.object({
  crimeType: z.string().min(1, 'Crime type is required'),
  location: z.string().min(1, 'Location is required'),
  city: z.string().min(1, 'City is required'),
  date: z.date({ required_error: 'Date of crime is required.' }),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  suspects: z.string().optional(),
  victims: z.string().optional(),
});

type EvidenceFile = {
  file: File;
  hash: string | null;
  isHashing: boolean;
}

export function CrimeReportForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [submissionState, setSubmissionState] = useState<'idle' | 'submitting' | 'animating' | 'success'>('idle');
  const [evidenceFiles, setEvidenceFiles] = useState<EvidenceFile[]>([]);
  const [generatedInfo, setGeneratedInfo] = useState({ caseId: '', transactionHash: '' });
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crimeType: '',
      location: '',
      city: '',
      description: '',
      suspects: '',
      victims: '',
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles: EvidenceFile[] = Array.from(event.target.files).map(file => ({ file, hash: null, isHashing: false }));
      setEvidenceFiles(prev => [...prev, ...newFiles]);
    }
  };

  const generateHash = (index: number) => {
    setEvidenceFiles(prev => {
        const newFiles = [...prev];
        newFiles[index].isHashing = true;
        return newFiles;
    });

    // Simulate async hash generation
    setTimeout(() => {
        const randomHash = `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
        setEvidenceFiles(prev => {
            const newFiles = [...prev];
            newFiles[index].hash = randomHash;
            newFiles[index].isHashing = false;
            return newFiles;
        });
    }, 1500);
  };


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmissionState('submitting');
    const caseId = `CR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100).padStart(3, '0')}`;
    const transactionHash = `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;

    setGeneratedInfo({ caseId, transactionHash });

    const reportData = {
        ...values,
        caseId,
        transactionHash,
        date: values.date.toISOString(),
        status: 'Open' as 'Open',
        suspects: values.suspects?.split(',').map(s => s.trim()).filter(s => s) || [],
        victims: values.victims?.split(',').map(v => v.trim()).filter(v => v) || [],
        evidence: evidenceFiles
            .filter(e => e.hash)
            .map(e => ({ id: `EV-${String(Math.random()).slice(2, 8)}`, name: e.file.name, hash: e.hash! })),
    };

    try {
        await addCrimeReport(reportData);
        setSubmissionState('animating');
        
        // Start animation, then show success, then redirect
        setTimeout(() => {
            setSubmissionState('success');
            toast({
                title: 'Report Submitted',
                description: `Case ${caseId} has been filed and stored on the blockchain.`,
            });
            setTimeout(() => {
                router.push('/dashboard/records');
            }, 3000);
        }, 3000);

    } catch (error) {
        console.error('Failed to submit report:', error);
        toast({
            title: 'Submission Failed',
            description: 'Could not save the report to the database.',
            variant: 'destructive'
        });
        setSubmissionState('idle');
    }
  }

  if (submissionState === 'animating' || submissionState === 'success') {
    return (
        <Card className="min-h-[600px] flex flex-col items-center justify-center p-8 bg-background font-mono text-primary overflow-hidden">
            <AnimatePresence mode="wait">
                {submissionState === 'animating' && (
                    <motion.div
                        key="animating"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center"
                    >
                         <h2 className="text-xl font-bold tracking-widest text-shadow mb-4">COMMITTING RECORD TO LEDGER...</h2>
                        <div className="flex items-center justify-center space-x-2 my-8">
                            {[...Array(5)].map((_, i) => (
                                <motion.div key={i} className="w-10 h-10 border-2 border-primary/50 bg-primary/10" />
                            ))}
                            <motion.div 
                                className="w-10 h-10 border-2 border-primary bg-primary/20 relative"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.5, type: 'spring' }}
                            >
                               <Loader2 className="absolute inset-0 m-auto h-6 w-6 animate-spin"/>
                            </motion.div>
                        </div>
                        <p className="text-sm text-primary/70">Record immutably stored on blockchain at {new Date().toISOString()}</p>
                    </motion.div>
                )}
                 {submissionState === 'success' && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        <CheckCircle className="h-16 w-16 mx-auto text-primary mb-4" />
                        <h2 className="text-2xl font-bold tracking-widest text-shadow mb-2">CRIME REPORT FILED SUCCESSFULLY</h2>
                        <p className="text-lg text-primary/80 mb-6">Immutable Record Created</p>
                        
                        <div className="space-y-4 text-left p-4 rounded-lg border border-primary/20 bg-primary/5 max-w-lg mx-auto">
                            <div>
                                <p className="text-xs font-semibold text-primary/70">CASE ID</p>
                                <p className="text-base break-all">{generatedInfo.caseId}</p>
                            </div>
                             <div>
                                <p className="text-xs font-semibold text-primary/70">BLOCKCHAIN TRANSACTION HASH</p>
                                <p className="text-sm break-all text-primary/80">{generatedInfo.transactionHash}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <style jsx>{`
                .text-shadow {
                    text-shadow: 0 0 5px hsl(var(--primary) / 0.5);
                }
            `}</style>
        </Card>
    );
  }


  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading">File a New Crime Report</CardTitle>
        <CardDescription>
          Provide detailed information about the incident. All records are immutably stored on the blockchain.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Accordion type="multiple" defaultValue={['item-1']} className="w-full">
              
              <AccordionItem value="item-1">
                <AccordionTrigger className="font-heading text-lg">Incident Details</AccordionTrigger>
                <AccordionContent className="pt-4 space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6 items-start">
                    <FormField
                      control={form.control}
                      name="crimeType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Crime Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a crime type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Theft">Theft</SelectItem>
                              <SelectItem value="Assault">Assault</SelectItem>
                              <SelectItem value="Burglary">Burglary</SelectItem>
                              <SelectItem value="Robbery">Robbery</SelectItem>
                              <SelectItem value="Vandalism">Vandalism</SelectItem>
                              <SelectItem value="Fraud">Fraud</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date of Incident</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={'outline'}
                                  className={cn(
                                    'w-full pl-3 text-left font-normal',
                                    !field.value && 'text-muted-foreground'
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, 'PPP')
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date > new Date() || date < new Date('1900-01-01')
                                }
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location / Address</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 123 Main St" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Lagos" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Detailed Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe the incident in detail..."
                            className="resize-y min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="font-heading text-lg">Parties Involved</AccordionTrigger>
                <AccordionContent className="pt-4 grid sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="suspects"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2"><Users className="h-4 w-4"/> Suspects</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., CP-001, John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="victims"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2"><BookUser className="h-4 w-4"/> Victims</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Jane Smith" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                 <AccordionTrigger className="font-heading text-lg">Evidence Management</AccordionTrigger>
                 <AccordionContent className="pt-4 space-y-4">
                   <div className="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 text-center hover:border-primary transition-colors">
                      <FileUp className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">Drag & drop files or click to upload</p>
                      <Input id="evidence-upload" type="file" multiple onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  </div>
                  
                  <div className="space-y-2">
                    {evidenceFiles.map((evidence, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded-md bg-muted/50 flex-wrap">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <File className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm truncate" title={evidence.file.name}>{evidence.file.name}</span>
                        </div>
                        <div className="mt-2 w-full sm:mt-0 sm:w-auto sm:pl-2">
                          {evidence.isHashing ? (
                            <div className="flex items-center gap-2 text-primary justify-end">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              <span className="text-xs">Generating Hash...</span>
                            </div>
                          ) : evidence.hash ? (
                             <div className="flex items-center gap-2 text-green-600 justify-end">
                                <CheckCircle className="h-4 w-4" />
                                <span className="text-xs font-mono truncate" title={evidence.hash}>{evidence.hash.substring(0, 12)}...</span>
                             </div>
                          ) : (
                            <Button type="button" size="sm" variant="secondary" onClick={() => generateHash(index)} className="w-full sm:w-auto">
                              Generate Hash
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                 </AccordionContent>
              </AccordionItem>

            </Accordion>
            
            <div className="flex justify-end pt-4">
              <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90" disabled={submissionState !== 'idle'}>
                {submissionState === 'submitting' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Report
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
