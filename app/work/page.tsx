import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Work | Lumina',
  description: 'A selection of our latest and greatest digital projects.',
};

const allProjects = [
  { slug: 'aura-fintech', title: 'Aura Fintech', category: 'Digital Product', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop' },
  { slug: 'verve-energy', title: 'Verve Energy', category: 'Brand Identity', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop' },
  { slug: 'lumina-os', title: 'Lumina OS', category: 'Web Experience', image: 'https://images.unsplash.com/photo-1635322966219-b2866c1b333a?q=80&w=2522&auto=format&fit=crop' },
  { slug: 'nova-ai', title: 'Nova AI', category: 'Creative Direction', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2520&auto=format&fit=crop' },
  { slug: 'strato', title: 'Strato Cloud', category: 'Web Engineering', image: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop' },
  { slug: 'nexus', title: 'Nexus Health', category: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop' }
];

export default function WorkPage() {
  return (
    <main className="flex-grow pt-32 pb-24">
      <div className="container mx-auto px-6">
        <section className="mb-24 text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">Selected Work.</h1>
          <p className="text-xl text-muted-foreground">
            A showcase of projects where strategy, design, and engineering converge to create impact.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {allProjects.map((project, index) => (
            <Link 
              key={project.slug} 
              href={`/work/${project.slug}`}
              className={`group flex flex-col ${index % 2 !== 0 ? 'md:mt-24' : ''}`}
            >
              <div className="relative aspect-[4/5] bg-secondary rounded-3xl overflow-hidden mb-6">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between flex-col">
                <p className="text-muted-foreground text-sm font-semibold tracking-widest uppercase mb-2">{project.category}</p>
                <h2 className="text-3xl font-bold group-hover:text-muted-foreground transition-colors">{project.title}</h2>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
