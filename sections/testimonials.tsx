'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const testimonials = [
  {
    quote: "Lumina completely redefined our digital presence. They aren't just an agency; they are strategic partners who genuinely care about the product.",
    author: "Sarah Jenkins",
    role: "CMO, Aura Fintech",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2574&auto=format&fit=crop"
  },
  {
    quote: "The level of craft and attention to detail is unparalleled. Their work elevated our brand to sit comfortably alongside industry giants.",
    author: "Michael Chang",
    role: "Founder, Nova AI",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670&auto=format&fit=crop"
  },
  {
    quote: "Working with Lumina was a masterclass in collaboration. They brought our vision to life with better execution than we ever imagined.",
    author: "Elena Rostova",
    role: "VP Design, Verve Energy",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2576&auto=format&fit=crop"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-background overflow-hidden border-y border-border/50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 text-center max-w-2xl mx-auto">
          What our <span className="text-muted-foreground">partners</span> say.
        </h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass p-10 rounded-3xl md:w-1/3 relative"
            >
              <div className="text-6xl text-accent/20 absolute top-4 left-6 font-serif">"</div>
              <p className="text-lg leading-[1.6] mb-8 relative z-10 pt-4 italic">
                {item.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border/50">
                  <Image 
                    src={item.avatar} 
                    alt={item.author} 
                    fill 
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold leading-none mb-1">{item.author}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
