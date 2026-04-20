import React, { useState } from 'react';
import { SERVICES } from '@/data/services';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { OrderModal } from '../order/OrderModal';
import { Service } from '@/types';

export function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Creative Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Choose from our specialized design categories, each optimized for quality and speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300">
                <CardHeader className="p-0 relative">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <Badge className="absolute top-4 right-4 bg-primary/90">
                    {service.category}
                  </Badge>
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <CardTitle className="mb-2 text-xl">{service.title}</CardTitle>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                    {service.description}
                  </p>
                  <p className="text-2xl font-bold text-primary">
                    Ksh {service.basePrice.toLocaleString()}
                    <span className="text-sm font-normal text-muted-foreground"> / starting</span>
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button 
                    onClick={() => setSelectedService(service)}
                    className="w-full rounded-full"
                  >
                    <ShoppingCart className="mr-2 w-4 h-4" />
                    Order Now
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <OrderModal 
        isOpen={!!selectedService} 
        onClose={() => setSelectedService(null)} 
        service={selectedService} 
      />
    </section>
  );
}