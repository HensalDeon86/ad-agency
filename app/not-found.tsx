import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex-grow min-h-screen flex items-center justify-center pt-24 pb-16">
      <div className="container mx-auto px-6 text-center flex flex-col items-center">
        <h1 className="text-[150px] md:text-[250px] font-black tracking-tighter leading-none bg-gradient-to-b from-foreground to-background bg-clip-text text-transparent opacity-80 mb-8">
          404
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Page not found</h2>
        <p className="text-xl text-muted-foreground max-w-md mb-12">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link 
          href="/" 
          className="flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform cursor-hover"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
