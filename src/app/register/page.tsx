import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { RegisterForm } from '@/components/register-form';
import { Icons } from '@/components/icons';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function RegisterPage() {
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
      
      <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm border-primary/50">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Provision New Officer</CardTitle>
          <CardDescription>Create a new account for authorized personnel</CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
      </Card>
    </main>
  );
}
