import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Lumina',
  description: 'Learn about our agency, our culture, and the people behind the award-winning digital experiences we create.',
};

export default function AboutPage() {
  return (
    <main className="flex-grow pt-32 pb-24">
      <div className="container mx-auto px-6">
        <section className="max-w-4xl mx-auto text-center mb-32">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 bg-gradient-to-r from-foreground to-foreground/50 bg-clip-text text-transparent">
            We are architects of the digital future.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Lumina is an independent global creative agency. We believe in the power of design to solve complex business challenges and create meaningful connections between brands and people.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-center">
          <div className="aspect-square bg-white/5 rounded-3xl relative overflow-hidden">
            {/* Placeholder Image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent" />
            <span className="absolute bottom-6 left-6 text-sm tracking-widest uppercase font-semibold text-white/50">Our Studio (NY)</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
            <div className="space-y-6 text-muted-foreground">
              <p>
                We don't just build websites; we craft digital ecosystems. Our approach is rooted in deep strategic thinking combined with uncompromising aesthetic standards.
              </p>
              <p>
                Every project begins with a question, not an answer. We partner intimately with our clients to unearth their core truths and translate them into compelling digital narratives.
              </p>
              <p>
                Quality is our only metric. Whether it's a subtle hover interaction or a complex backend architecture, we believe that the details aren't just the details, they make the product.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-32">
          <h2 className="text-4xl font-bold tracking-tighter mb-16 text-center">Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[ 
              { name: 'Alex Rivera', role: 'Founder & CEO' },
              { name: 'Sam Chen', role: 'Chief Creative Officer' },
              { name: 'Jordan Hayes', role: 'Head of Technology' }
            ].map(leader => (
              <div key={leader.name} className="flex flex-col items-center text-center">
                <div className="w-48 h-48 rounded-full bg-secondary mb-6 relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                </div>
                <h3 className="text-xl font-bold">{leader.name}</h3>
                <p className="text-muted-foreground">{leader.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
