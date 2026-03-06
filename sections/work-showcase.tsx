'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Aura Fintech',
    category: 'Digital Product',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
    size: 'large',
  },
  {
    title: 'Verve Energy',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop',
    size: 'small',
  },
  {
    title: 'Lumina OS',
    category: 'Web Experience',
    image: 'https://plus.unsplash.com/premium_photo-1687355994967-75a3aa445483?q=80&w=2522&auto=format&fit=crop',
    size: 'small',
  },
  {
    title: 'Nova AI',
    category: 'Creative Direction',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2520&auto=format&fit=crop',
    size: 'large',
  },
];

export function WorkShowcase() {
  return (
    <section className="py-32 bg-background border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Selected <span className="text-muted-foreground">Work</span>.
          </h2>
          <Link href="/work" className="group flex items-center gap-2 font-semibold pb-2 border-b border-foreground hover:text-muted-foreground hover:border-muted-foreground transition-colors">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl bg-secondary cursor-pointer ${
                project.size === 'large' ? 'aspect-square md:aspect-[4/5]' : 'aspect-square md:aspect-video'
              }`}
            >
              <div className="absolute inset-0 img-loading z-0" />
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 z-10"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-white/80 font-medium tracking-wide text-sm mb-2">{project.category}</p>
                    <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black -rotate-45 group-hover:rotate-0 transition-transform duration-500 delay-100">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
