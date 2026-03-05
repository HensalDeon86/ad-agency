import { Metadata } from 'next';
import { Palette, Layout, Code2, Sparkles, Megaphone, BarChart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services | Lumina',
  description: 'Explore our comprehensive suite of digital services including Branding, UI/UX, Web Dev, and Performance Marketing.',
};

const allServices = [
  { icon: <Palette />, name: 'Brand Identity', desc: 'Logos, typograhpy, color systems, and comprehensive brand guidelines.' },
  { icon: <Layout />, name: 'UI/UX Design', desc: 'Wireframing, prototyping, user testing, and interaction design.' },
  { icon: <Code2 />, name: 'Web Engineering', desc: 'Headless CMS, React/Next.js, complex web applications.' },
  { icon: <Sparkles />, name: 'Motion & 3D', desc: 'WebGL, Three.js, GSAP animations, and immersive experiences.' },
  { icon: <Megaphone />, name: 'Content Strategy', desc: 'Copywriting, content modeling, and digital storytelling.' },
  { icon: <BarChart />, name: 'Performance', desc: 'SEO, analytics tracking, conversion rate optimization.' },
];

export default function ServicesPage() {
  return (
    <main className="flex-grow pt-32 pb-24">
      <div className="container mx-auto px-6">
        <section className="mb-24">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">What we do.</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            We provide end-to-end digital solutions, from initial strategy to final deployment. Our multidisciplinary team works as an extension of yours.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((service) => (
            <div key={service.name} className="glass p-10 rounded-3xl group hover:bg-white/[0.08] transition-colors">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-foreground group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h2 className="text-2xl font-bold mb-4">{service.name}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
