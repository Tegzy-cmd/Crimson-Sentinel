import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Fingerprint, Link2 } from 'lucide-react';

export default function Home() {
  const heroBg = PlaceHolderImages.find((img) => img.id === 'login-bg');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto h-16 flex items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-bold">Crimson Sentinel</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link href="/dashboard/report-crime">Report a Crime</Link>
            </Button>
            <Button asChild>
              <Link href="/login">Officer Login</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 text-center text-white">
          {heroBg && (
            <Image
              src={heroBg.imageUrl}
              alt={heroBg.description}
              fill
              className="object-cover -z-10 brightness-[.20]"
              data-ai-hint={heroBg.imageHint}
              priority
            />
          )}
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 tracking-tight">
              Revolutionizing Crime Profiling
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground mb-8">
              Crimson Sentinel provides an immutable, blockchain-based platform for secure and transparent crime data management, empowering law enforcement with next-generation tools.
            </p>
            <Button size="lg" asChild>
              <Link href="/dashboard">Access Dashboard</Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Key Features</h2>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Discover the powerful tools at your disposal for modern law enforcement.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <CardTitle>Immutable Records</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Every crime report and piece of evidence is permanently recorded and verified on a distributed ledger, ensuring data integrity and preventing tampering.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                   <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                    <Fingerprint className="h-8 w-8" />
                  </div>
                  <CardTitle>AI-Powered Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Leverage advanced AI to analyze records, identify patterns, and uncover hidden connections between suspects and cases, accelerating investigations.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                   <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                    <Link2 className="h-8 w-8" />
                  </div>
                  <CardTitle>Centralized Profiles</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Maintain a single, unified source of truth for suspect profiles, including biometrics and criminal history, updated in real-time across the network.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 bg-card border-t">
        <div className="container mx-auto text-center text-muted-foreground text-sm px-4">
          <p>&copy; {new Date().getFullYear()} Crimson Sentinel. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
