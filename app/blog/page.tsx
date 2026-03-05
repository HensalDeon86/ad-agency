import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog & Insights | Lumina',
  description: 'Thoughts on design, technology, culture, and the future of digital experiences.',
};

const posts = [
  {
    title: 'The Future of Spatial Computing in E-commerce',
    excerpt: 'How brands are leveraging AR and VR to create immersive shopping experiences that convert.',
    date: 'Oct 12, 2024',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2670&auto=format&fit=crop'
  },
  {
    title: 'Minimalism is Dead. Long Live Maximalism.',
    excerpt: 'Exploring the shift back to bold, expressive, and highly interactive digital aesthetics.',
    date: 'Sep 28, 2024',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop'
  },
  {
    title: 'Building Resilient Design Systems for Scale',
    excerpt: 'A technical deep dive into architecting token-based systems that grow with your product.',
    date: 'Sep 15, 2024',
    category: 'Engineering',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2664&auto=format&fit=crop'
  },
  {
    title: 'Why Storytelling Beats Features',
    excerpt: 'The psychological impact of narrative-driven landing pages vs feature-first approaches.',
    date: 'Aug 30, 2024',
    category: 'Strategy',
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2670&auto=format&fit=crop'
  }
];

export default function BlogPage() {
  return (
    <main className="flex-grow pt-32 pb-24">
      <div className="container mx-auto px-6">
        <section className="mb-24 text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">Insights.</h1>
          <p className="text-xl text-muted-foreground">
            Thoughts, theories, and technical deep-dives from the Lumina team.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {posts.map((post, i) => (
            <Link key={i} href="#" className="group flex flex-col gap-6">
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-secondary">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <div className="flex items-center gap-4 mb-3 text-sm font-semibold tracking-widest uppercase text-muted-foreground">
                  <span>{post.category}</span>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span>{post.date}</span>
                </div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-muted-foreground transition-colors">{post.title}</h2>
                <p className="text-muted-foreground line-clamp-2">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
