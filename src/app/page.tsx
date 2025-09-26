import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { LoginForm } from '@/components/login-form';
import { Icons } from '@/components/icons';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const loginBg = PlaceHolderImages.find((img) => img.id === 'login-bg');

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      {loginBg && (
        <Image
          src={loginBg.imageUrl}
          alt={loginBg.description}
          fill
          className="object-cover -z-10 brightness-[.25]"
          data-ai-hint={loginBg.imageHint}
          priority
        />
      )}
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center gap-2 text-white">
          <Icons.logo className="h-8 w-8" />
          <h1 className="font-headline text-2xl font-bold">Crimson Sentinel</h1>
        </Link>
      </div>
      
      <Card className="w-full max-w-sm bg-card/80 backdrop-blur-sm border-primary/50">
        <CardHeader className="text-center items-center">
          <Icons.logo className="h-12 w-12 text-primary mb-4" />
          <CardTitle className="text-2xl font-headline">Officer Access</CardTitle>
          <CardDescription>Enter your credentials to access the dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
      
      <div className="mt-4 text-center text-sm">
        <p className="text-gray-400">
            Need to provision a new officer account?
            <Button variant="link" asChild className="text-primary/90">
                <Link href="/register">Register Here</Link>
            </Button>
        </p>
      </div>

    </main>
  );
}
