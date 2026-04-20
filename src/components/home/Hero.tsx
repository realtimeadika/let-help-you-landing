import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, MessageCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-primary/5 rounded-bl-[100px] blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/2 bg-accent/10 rounded-tr-[100px] blur-3xl" />

      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6">
              <Sparkles className="w-4 h-4" />
              AI-POWERED DESIGN HUB
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              Elevate Your Brand with <span className="text-primary italic">Precision</span> Design.
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
              The premier graphics studio for Karatina University comrades and beyond. 
              Get professional logos, branding, and UI/UX designs with instant AI-driven pricing and M-Pesa payments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="rounded-full px-8 text-lg h-14 shadow-lg shadow-primary/20">
                Start My Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 text-lg h-14 bg-background/50">
                <MessageCircle className="mr-2 w-5 h-5" />
                WhatsApp Us
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-background aspect-[4/3]">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/36250dd7-4cc7-476e-adc7-6341997b613c/hero-studio-ec60408f-1776714503497.webp" 
                alt="Studio Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-background p-4 rounded-2xl shadow-xl border animate-bounce-slow">
              <p className="text-xs text-muted-foreground font-medium">Completed Projects</p>
              <p className="text-2xl font-bold text-primary">1,200+</p>
            </div>
            <div className="absolute -top-6 -right-6 bg-background p-4 rounded-2xl shadow-xl border animate-bounce-slow delay-300">
              <p className="text-xs text-muted-foreground font-medium">Customer Satisfaction</p>
              <p className="text-2xl font-bold text-accent">99%</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}