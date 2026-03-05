import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us | Lumina',
  description: 'Get in touch with us to start a project or learn more about our services.',
};

export default function ContactPage() {
  return (
    <main className="flex-grow pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">Hello.</h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-lg">
              Whether you have a fully fleshed-out RFP or just a rough idea, we'd love to hear from you.
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold text-muted-foreground mb-2 text-sm tracking-widest uppercase">General Inquiries</h3>
                <a href="mailto:hello@lumina.agency" className="text-2xl font-bold hover:underline underline-offset-8">hello@lumina.agency</a>
              </div>
              
              <div>
                <h3 className="font-semibold text-muted-foreground mb-2 text-sm tracking-widest uppercase">Our Office</h3>
                <p className="text-lg">
                  1200 Digital Ave, Suite 400<br />
                  New York, NY 10001
                </p>
              </div>
            </div>
          </div>
          
          <div className="glass-dark p-8 md:p-12 rounded-3xl">
            <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
            <form className="space-y-6 flex flex-col items-start w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <input type="text" id="name" className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input type="email" id="email" className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow" placeholder="jane@company.com" />
                </div>
              </div>
              
              <div className="space-y-2 w-full">
                <label htmlFor="budget" className="text-sm font-medium">Estimated Budget</label>
                <select id="budget" className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow">
                  <option value="">Select a range</option>
                  <option value="10k-25k">$10k - $25k</option>
                  <option value="25k-50k">$25k - $50k</option>
                  <option value="50k-100k">$50k - $100k</option>
                  <option value="100k+">$100k+</option>
                </select>
              </div>
              
              <div className="space-y-2 w-full">
                <label htmlFor="message" className="text-sm font-medium">Project Details</label>
                <textarea id="message" rows={5} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow resize-none" placeholder="Tell us about your goals..."></textarea>
              </div>
              
              <button disabled type="button" className="opacity-50 cursor-not-allowed bg-foreground text-background px-8 py-4 rounded-full font-bold self-start mt-4">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
