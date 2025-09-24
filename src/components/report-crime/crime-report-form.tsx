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
import { CalendarIcon, FileUp, CheckCircle } from 'lucide-react';
import { Calendar } from '../ui/calendar';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Label } from '@/components/ui/label';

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
}

export function CrimeReportForm() {
  const { toast } = useToast();
  const [evidenceFiles, setEvidenceFiles] = useState<EvidenceFile[]>([]);
  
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
      const newFiles: EvidenceFile[] = Array.from(event.target.files).map(file => ({ file, hash: null }));
      setEvidenceFiles(prev => [...prev, ...newFiles]);
    }
  };

  const generateHash = (index: number) => {
    // Simulate hash generation
    const randomHash = `0x${[...Array(32)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
    const newFiles = [...evidenceFiles];
    newFiles[index].hash = randomHash;
    setEvidenceFiles(newFiles);
  };


  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    console.log(evidenceFiles);
    toast({
      title: 'Report Submitted',
      description: 'The crime report has been successfully filed and stored on the blockchain.',
      variant: 'default'
    });
    form.reset();
    setEvidenceFiles([]);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">File a New Crime Report</CardTitle>
            <CardDescription>
              Provide detailed information about the incident. All records are immutably stored on the blockchain.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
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

            <div className="grid md:grid-cols-2 gap-6">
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Parties Involved</CardTitle>
            <CardDescription>Enter known suspect or victim information. Use IDs if available.</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="suspects"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Suspects</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., SP-001, John Doe" {...field} />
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
                  <FormLabel>Victims</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Jane Smith" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Evidence Management</CardTitle>
            <CardDescription>Upload digital evidence. A unique, immutable hash will be generated on the blockchain for each file.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               <div>
                  <Label htmlFor="evidence-upload" className="flex items-center gap-2 cursor-pointer text-primary">
                    <FileUp className="h-5 w-5" />
                    <span>Upload Files</span>
                  </Label>
                  <Input id="evidence-upload" type="file" multiple onChange={handleFileChange} className="sr-only" />
              </div>
              
              <div className="space-y-2">
                {evidenceFiles.map((evidence, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded-md bg-muted/50">
                    <span className="text-sm truncate pr-4">{evidence.file.name}</span>
                    {evidence.hash ? (
                       <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-xs font-mono truncate">{evidence.hash.substring(0, 12)}...</span>
                       </div>
                    ) : (
                      <Button type="button" size="sm" variant="secondary" onClick={() => generateHash(index)}>
                        Generate Hash
                      </Button>
                    )}
                  </div>
                ))}
              </div>
             </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90">
            Submit Report
          </Button>
        </div>
      </form>
    </Form>
  );
}
