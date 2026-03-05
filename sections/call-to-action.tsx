'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export function CallToAction() {
  return (
    <section className="py-40 relative overflow-hidden bg-foreground text-background">
      {/* Abstract gradient waves */}
      <div className="absolute top-0 left-0 right-0 h-[1000px] w-full mix-blend-overlay opacity-30 pointer-events-none">
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -left-1/4 w-full h-full bg-gradient-to-br from-white/40 to-transparent rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-full h-full bg-gradient-to-bl from-white/20 to-transparent rounded-full blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-8"
        >
          Have an idea? <br />
          <span className="text-white/50">Let's build it.</span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link 
            href="/contact" 
            className="inline-block mt-8 px-10 py-5 bg-background text-foreground rounded-full text-xl font-bold hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            Start a Project
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
