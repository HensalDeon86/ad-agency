'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import gsap from 'gsap';

export function HomeHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Use a constant for parallax on mobile to prevent staggering
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  
  // Create mobile-safe transforms
  const desktopY = y;
  const desktopOpacity = opacity;

  useEffect(() => {
    // GSAP animation for text load
    if (textRef.current) {
      const chars = textRef.current.querySelectorAll('.char');
      gsap.fromTo(
        chars,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.02,
          duration: 0.8,
          ease: 'power4.out',
          delay: 0, // Removed delay for faster perceived load
        }
      );
    }
  }, []);

  return (
    <section ref={containerRef} className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden bg-background touch-pan-y md:touch-auto">
      {/* Abstract Background Elements - Optimized for mobile performance */}
      <div 
        className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-white/5 rounded-full blur-[60px] md:blur-[120px] pointer-events-none hidden md:block md:animate-pulse" 
        style={{ animationDuration: '8s' }} 
      />
      <div 
        className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[60px] md:blur-[120px] pointer-events-none md:animate-pulse" 
        style={{ animationDuration: '10s' }} 
      />
      
      {/* 3D Geometric representations - Hidden on small mobile to save GPU */}
      <motion.div 
        animate={{ rotate: 360, y: [0, -20, 0] }}
        transition={{ rotate: { repeat: Infinity, duration: 30, ease: "linear" }, y: { repeat: Infinity, duration: 5, ease: "easeInOut" } }}
        className="absolute top-[20%] right-[15%] w-32 h-32 border-[1px] border-white/10 rounded-full opacity-50 hidden md:block"
      />
      <motion.div 
        animate={{ rotate: -360, y: [0, 30, 0] }}
        transition={{ rotate: { repeat: Infinity, duration: 40, ease: "linear" }, y: { repeat: Infinity, duration: 7, ease: "easeInOut" } }}
        className="absolute bottom-[30%] left-[10%] w-48 h-48 border-[1px] border-white/5 rounded-lg opacity-30 hidden md:block"
      />

      <motion.div
        className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center [will-change:transform,opacity]"
        style={{ 
          y: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : y,
          opacity: typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : opacity 
        }}
      >
        <div className="max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-block px-4 py-1.5 mb-6 glass rounded-full text-sm font-medium tracking-wide uppercase"
          >
            Digital Creative Agency
          </motion.div>
          
          <h1 ref={textRef} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-tight md:leading-[1.1] mb-8 overflow-hidden">
            <span className="block overflow-hidden pb-1">
              <span className="char inline-block">W</span>
              <span className="char inline-block">e</span>
              <span className="char inline-block">&nbsp;</span>
              <span className="char inline-block">c</span>
              <span className="char inline-block">r</span>
              <span className="char inline-block">e</span>
              <span className="char inline-block">a</span>
              <span className="char inline-block">t</span>
              <span className="char inline-block">e</span>
            </span>
            <span className="block overflow-hidden text-muted-foreground pb-1">
              <span className="char inline-block">d</span>
              <span className="char inline-block">i</span>
              <span className="char inline-block">g</span>
              <span className="char inline-block">i</span>
              <span className="char inline-block">t</span>
              <span className="char inline-block">a</span>
              <span className="char inline-block">l</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="char inline-block text-accent">e</span>
              <span className="char inline-block text-accent">x</span>
              <span className="char inline-block text-accent">p</span>
              <span className="char inline-block text-accent">e</span>
              <span className="char inline-block text-accent">r</span>
              <span className="char inline-block text-accent">i</span>
              <span className="char inline-block text-accent">e</span>
              <span className="char inline-block text-accent">n</span>
              <span className="char inline-block text-accent">c</span>
              <span className="char inline-block text-accent">e</span>
              <span className="char inline-block text-accent">s</span>
              <span className="char inline-block text-accent">.</span>
            </span>
          </h1>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <Link 
              href="/work" 
              className="group flex items-center justify-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-semibold text-lg transition-transform hover:scale-105 cursor-hover"
            >
              View Our Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="max-w-xs text-muted-foreground text-sm font-medium border-l border-border/50 pl-4">
              Award-winning agency partnering with forward-thinking brands globally.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-foreground to-transparent"
        />
      </motion.div>
    </section>
  );
}
