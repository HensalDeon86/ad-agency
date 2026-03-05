'use client';

import { motion } from 'framer-motion';
import { Globe, Cpu, Zap, Activity, Shield, Box, Triangle, Circle } from 'lucide-react';

const clients = [
  { name: 'Google', icon: <Globe className="w-6 h-6 md:w-8 md:h-8" /> },
  { name: 'Apple', icon: <Cpu className="w-6 h-6 md:w-8 md:h-8" /> },
  { name: 'Stripe', icon: <Shield className="w-6 h-6 md:w-8 md:h-8" /> },
  { name: 'Nike', icon: <Zap className="w-6 h-6 md:w-8 md:h-8" /> },
  { name: 'Spotify', icon: <Box className="w-6 h-6 md:w-8 md:h-8" /> },
  { name: 'Vercel', icon: <Triangle className="w-6 h-6 md:w-8 md:h-8" /> },
  { name: 'Linear', icon: <Activity className="w-6 h-6 md:w-8 md:h-8" /> },
  { name: 'LVMH', icon: <Circle className="w-6 h-6 md:w-8 md:h-8" /> },
];

const doubledClients = [...clients, ...clients];

export function ClientsMarquee() {
  return (
    <section className="py-24 overflow-hidden border-y border-border/50 bg-background">
      <div className="container mx-auto px-6 mb-12">
        <p className="text-sm font-semibold tracking-widest uppercase text-muted-foreground text-center">
          Trusted by innovative teams worldwide
        </p>
      </div>

      <div className="relative flex overflow-x-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 30 }}
          className="flex whitespace-nowrap"
        >
          {doubledClients.map((client, index) => (
            <div
              key={index}
              className="mx-8 md:mx-16 flex items-center gap-4 min-w-[150px] text-foreground/20 hover:text-foreground transition-colors duration-300"
            >
              {client.icon}
              <span className="text-xl md:text-2xl font-bold uppercase tracking-widest">
                {client.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
