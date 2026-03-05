'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center">
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-24 h-24 rounded-full border-2 border-border border-t-foreground"
        />
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.5, repeatType: 'reverse', repeat: Infinity }}
           className="absolute text-sm font-bold tracking-widest uppercase text-foreground"
        >
          Lumina
        </motion.div>
      </div>
    </div>
  );
}
