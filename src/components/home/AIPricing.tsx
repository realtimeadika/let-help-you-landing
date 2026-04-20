import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Zap, CheckCircle2 } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function AIPricing() {
  const [complexity, setComplexity] = useState(50);
  const [urgency, setUrgency] = useState(50);

  const calculatePrice = () => {
    const base = 2000;
    const complexityFactor = complexity / 10;
    const urgencyFactor = urgency / 10;
    return Math.floor(base + (complexityFactor * 50) + (urgencyFactor * 100));
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/[0.02] -z-10" />
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <Badge variant="outline" className="mb-4 border-primary/20 text-primary">
              AI ENGINE V2.0
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Smart Pricing for <span className="text-primary underline decoration-wavy decoration-accent/30">Smart Projects.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our AI Pricing Engine analyzes your project requirements, complexity, and deadline to give you an instant, fair quote. No more waiting for manual estimates.
            </p>
            
            <div className="space-y-4">
              {[
                'Instant M-Pesa STK Push',
                'Transparent dynamic pricing',
                'Priority queue for urgent tasks',
                'Automated receipt generation'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <Card className="p-8 border-2 border-primary/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Brain className="w-20 h-20" />
              </div>
              
              <CardContent className="p-0 space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-primary" />
                      Design Complexity
                    </label>
                    <span className="text-primary font-bold">{complexity}%</span>
                  </div>
                  <Slider 
                    value={[complexity]} 
                    onValueChange={(v) => setComplexity(v[0])} 
                    max={100} 
                    step={1}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <Zap className="w-4 h-4 text-accent" />
                      Urgency / Deadline
                    </label>
                    <span className="text-accent font-bold">{urgency}%</span>
                  </div>
                  <Slider 
                    value={[urgency]} 
                    onValueChange={(v) => setUrgency(v[0])} 
                    max={100} 
                    step={1}
                  />
                </div>

                <div className="pt-8 border-t border-dashed">
                  <p className="text-sm text-muted-foreground mb-1">Estimated AI Quote</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black text-primary">Ksh {calculatePrice()}</span>
                    <span className="text-muted-foreground">/ one-time</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-4 italic uppercase tracking-widest">
                    * Final price may vary based on specific revisions
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}