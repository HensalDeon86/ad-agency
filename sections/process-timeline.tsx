'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    description: 'We dive deep into your brand, understanding your audience, market position, and core objectives to establish a solid foundation.',
  },
  {
    number: '02',
    title: 'Creative Direction',
    description: 'Translating strategy into visual concepts. We explore aesthetic directions that align with your brands future state.',
  },
  {
    number: '03',
    title: 'Design & Engineering',
    description: 'Crafting pixel-perfect designs and robust architectures. We build scalable digital experiences using bleeding-edge technology.',
  },
  {
    number: '04',
    title: 'Testing & Launch',
    description: 'Rigorous quality assurance ensures flawless execution. We optimize for performance and orchestrate a seamless rollout.',
  },
];

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // Removed GSAP in favor of Framer Motion for better React performance and consistency
  return (
    <section ref={containerRef} className="py-32 bg-muted/30 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            Our <span className="text-muted-foreground">Methodology</span>.
          </h2>
          <p className="text-lg text-muted-foreground">
            A proven framework designed to transform complexities into elegant, highly functional digital solutions.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Center Timeline Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-border/50 -translate-x-1/2" />
          
          {/* Animated Line Fill */}
          <motion.div 
            style={{ height: pathLength }}
            className="absolute left-[28px] md:left-1/2 top-0 w-[2px] bg-foreground origin-top -translate-x-1/2 z-10" 
          />

          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div 
                key={step.number} 
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`process-item relative flex flex-col md:flex-row gap-8 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                
                {/* Number Indicator */}
                <div className="absolute left-[28px] md:left-1/2 w-14 h-14 bg-background border-2 border-foreground rounded-full flex items-center justify-center text-xl font-black z-20 -translate-x-1/2 transition-colors duration-500 group-hover:bg-foreground group-hover:text-background">
                  {step.number}
                </div>

                <div className={`md:w-1/2 pl-24 md:pl-0 ${
                  index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'
                }`}>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
