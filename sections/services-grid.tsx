'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Layout, Palette, Code2, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: <Palette className="w-8 h-8" />,
    title: 'Brand Identity',
    description: 'Distinctive visual systems that capture your essence and stand out in a crowded market.',
  },
  {
    icon: <Layout className="w-8 h-8" />,
    title: 'UI/UX Design',
    description: 'Intuitive user experiences with award-setting aesthetics that convert users into advocates.',
  },
  {
    icon: <Code2 className="w-8 h-8" />,
    title: 'Web Engineering',
    description: 'Performant, scalable, and modern architectures using the latest tech stacks like Next.js.',
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'Motion & 3D',
    description: 'Immersive interactions and 3D experiences that elevate your digital presence to premium tiers.',
  },
];

export function ServicesGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="py-32 relative bg-background overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} 
      />
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
              Expertise that drives <span className="text-muted-foreground">growth</span>.
            </h2>
            <p className="text-lg text-muted-foreground w-3/4">
              We deliver end-to-end digital solutions, combining strategic thinking with exceptional craftsmanship.
            </p>
          </div>
          <Link href="/services" className="group flex items-center gap-2 font-semibold pb-2 border-b border-foreground hover:text-muted-foreground hover:border-muted-foreground transition-colors">
            All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group glass-dark p-10 rounded-3xl hover:bg-white/[0.08] transition-all duration-500 relative overflow-hidden border border-white/5 hover:border-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors" />
              
              <div className="mb-8 p-4 bg-white/5 rounded-2xl inline-block text-foreground group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background abstract shape moving faintly on scroll */}
      <motion.div style={{ y }} className="absolute right-0 top-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
    </section>
  );
}
