import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Service } from '@/types';
import { toast } from 'sonner';
import { Phone, CheckCircle, CreditCard, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
}

type Step = 'details' | 'payment' | 'success';

export function OrderModal({ isOpen, onClose, service }: OrderModalProps) {
  const [step, setStep] = useState<Step>('details');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!service) return null;

  const handleNext = () => {
    if (!name || !phone) {
      toast.error('Please fill in all details');
      return;
    }
    setStep('payment');
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate M-Pesa STK Push
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setIsProcessing(false);
    setStep('success');
    toast.success('Payment Request Sent! Please check your phone.');
  };

  const reset = () => {
    setStep('details');
    setPhone('');
    setName('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={reset}>
      <DialogContent className="sm:max-w-[425px]">
        <AnimatePresence mode="wait">
          {step === 'details' && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <DialogHeader>
                <DialogTitle>Order {service.title}</DialogTitle>
                <DialogDescription>
                  Enter your details to proceed with the order.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">M-Pesa Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="phone" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)} 
                      className="pl-9" 
                      placeholder="07XX XXX XXX" 
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleNext} className="w-full">Continue to Payment</Button>
              </DialogFooter>
            </motion.div>
          )}

          {step === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center py-6"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-green-600" />
              </div>
              <DialogTitle className="mb-2 text-2xl">Confirm M-Pesa Payment</DialogTitle>
              <DialogDescription className="mb-8">
                We will send an STK Push for <b>Ksh {service.basePrice.toLocaleString()}</b> to <b>{phone}</b>.
              </DialogDescription>
              <Button 
                onClick={handlePayment} 
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Pay with M-Pesa'
                )}
              </Button>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-primary" />
              </div>
              <DialogTitle className="text-2xl mb-2">Order Received!</DialogTitle>
              <DialogDescription className="mb-8">
                Your order is being processed. You will receive a WhatsApp notification shortly with further instructions.
              </DialogDescription>
              <Button onClick={reset} className="w-full">Great, Thanks!</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}