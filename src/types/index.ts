export interface Service {
  id: string;
  title: string;
  description: string;
  basePrice: number;
  category: 'Branding' | 'Social Media' | 'Print' | 'UI/UX';
  image: string;
}

export interface Order {
  id: string;
  serviceId: string;
  customerName: string;
  customerPhone: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  amount: number;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}