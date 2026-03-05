import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  // In a real app, fetch the project based on params.slug
  return {
    title: `${resolvedParams.slug} | Lumina Case Study`,
    description: `A detailed case study exploring our work for ${resolvedParams.slug}.`,
  };
}

// Dummy data generator simulating CMS fetch
function getProject(slug: string) {
  return {
    title: slug.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    client: "Acme Corp",
    role: "Full Service (Strategy, UI/UX, Engineering)",
    timeline: "3 Months",
    heroImage: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop',
    overview: "We partnered with the team to completely reimagine their digital ecosystem from the ground up, focusing on a modern aesthetic, performant architecture, and highly converting user journeys.",
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.slug);

  return (
    <main className="flex-grow pt-32 pb-24 bg-background">
      <article>
        {/* Header container */}
        <div className="container mx-auto px-6 mb-16">
          <Link href="/work" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-12 transition-colors font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to Work
          </Link>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-12">{project.title}</h1>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-8">
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-2">Client</p>
              <p className="font-medium">{project.client}</p>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-2">Role</p>
              <p className="font-medium">{project.role}</p>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-2">Timeline</p>
              <p className="font-medium">{project.timeline}</p>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-2">Live Site</p>
              <a href="#" className="inline-flex items-center gap-1 font-medium hover:text-muted-foreground transition-colors">
                Visit <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full aspect-video md:aspect-[21/9] relative bg-secondary mb-24">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Overview */}
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-32">
            <h2 className="text-3xl font-bold mb-8">The Challenge</h2>
            <p className="text-xl md:text-3xl text-muted-foreground leading-relaxed font-medium">
              "{project.overview}"
            </p>
          </div>
          
          {/* Content block simulation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
             <div className="aspect-square bg-secondary rounded-3xl" />
             <div className="flex flex-col justify-center p-8 lg:p-16">
               <h3 className="text-2xl font-bold mb-6">Strategic Design</h3>
               <p className="text-muted-foreground leading-relaxed mb-6">We implemented a robust design system that allows for rapid scaling across the entire product suite while maintaining strict visual cohesion and brand alignment.</p>
               <p className="text-muted-foreground leading-relaxed">The architecture was overhauled to leverage Next.js App Router for incredible performance gains and SEO capabilities.</p>
             </div>
          </div>
          
          <div className="w-full aspect-video bg-secondary rounded-3xl mb-32" />
          
        </div>
      </article>

      {/* Next Project Teaser */}
      <section className="bg-foreground text-background py-32 text-center mt-32">
          <p className="text-sm font-semibold tracking-widest uppercase text-white/50 mb-8">Next Project</p>
          <Link href="/work" className="text-5xl md:text-8xl font-black tracking-tighter hover:opacity-80 transition-opacity">
            View All Work &rarr;
          </Link>
      </section>
    </main>
  );
}
