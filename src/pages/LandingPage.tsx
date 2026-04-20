import React from 'react';
import { Hero } from '@/components/home/Hero';
import { Services } from '@/components/home/Services';
import { AIPricing } from '@/components/home/AIPricing';
import { Palette, Share2, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function LandingPage() {
  const features = [
    { title: 'Creative Freedom', desc: 'Unlimited revisions until you are 100% satisfied with the result.', icon: Palette },
    { title: 'Global Standards', desc: 'Designs built using industry-leading tools and AI-enhanced precision.', icon: Sparkles },
    { title: 'Instant Delivery', desc: 'Automated order processing with real-time WhatsApp updates.', icon: Share2 },
    { title: 'Secure M-Pesa', desc: 'Trusted Kenyan payment integration for safe, fast transactions.', icon: ShieldCheck },
  ];

  return (
    <main>
      <Hero />
      
      {/* Features Ribbon */}
      <section className="bg-primary py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={f.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
                  <f.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white leading-tight">{f.title}</h3>
                  <p className="text-white/70 text-xs">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Services />
      <AIPricing />

      {/* Portfolio Call to Action */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="rounded-[40px] bg-accent p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="flex-1 space-y-6 relative z-10 text-white">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Ready to collaborate with the Comrades?</h2>
              <p className="text-white/80 text-lg">
                Join 500+ happy clients who trust Karatina Comrades Graphics Studio for their branding needs.
              </p>
              <Button size="lg" className="bg-white text-accent hover:bg-white/90 rounded-full px-10">
                View Our Portfolio
              </Button>
            </div>
            <div className="flex-1 relative z-10 w-full md:w-auto">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/36250dd7-4cc7-476e-adc7-6341997b613c/comrades-collaboration-90d2a2a8-1776714503889.webp" 
                alt="Comrades Collaboration" 
                className="rounded-3xl shadow-2xl w-full max-w-lg mx-auto transform rotate-3"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}