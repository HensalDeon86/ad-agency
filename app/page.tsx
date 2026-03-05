import { HomeHero } from '@/sections/home-hero';
import { ClientsMarquee } from '@/sections/clients-marquee';
import { ServicesGrid } from '@/sections/services-grid';
import { WorkShowcase } from '@/sections/work-showcase';
import { ProcessTimeline } from '@/sections/process-timeline';
import { Testimonials } from '@/sections/testimonials';
import { CallToAction } from '@/sections/call-to-action';

export default function Home() {
  return (
    <main className="flex-grow">
      <HomeHero />
      <ClientsMarquee />
      <ServicesGrid />
      <WorkShowcase />
      <ProcessTimeline />
      <Testimonials />
      <CallToAction />
    </main>
  );
}
