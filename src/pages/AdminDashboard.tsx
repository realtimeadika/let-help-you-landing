import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

export function AdminDashboard() {
  const stats = [
    { title: 'Total Revenue', value: 'Ksh 245,600', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Active Orders', value: '18', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Customers', value: '142', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'AI Pricing Hits', value: '890', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  const recentOrders = [
    { id: 'ORD-1234', customer: 'John Mwangi', service: 'Logo Design', amount: 'Ksh 1,500', status: 'Processing', date: '2h ago' },
    { id: 'ORD-1235', customer: 'Sarah Wambui', service: 'Social Media Kit', amount: 'Ksh 2,500', status: 'Completed', date: '5h ago' },
    { id: 'ORD-1236', customer: 'David Kamau', service: 'UI/UX Mobile', amount: 'Ksh 5,000', status: 'Pending', date: '1d ago' },
    { id: 'ORD-1237', customer: 'Grace Atieno', service: 'Print Flyers', amount: 'Ksh 2,000', status: 'Completed', date: '2d ago' },
  ];

  return (
    <div className="min-h-screen bg-muted/20 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Real-time overview of your design studio operations.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Export Reports</Button>
            <Button>Create New Service</Button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bg}`}>
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recent Orders Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between border-b px-6">
            <CardTitle>Recent Orders</CardTitle>
            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search orders..." className="pl-9 w-[200px]" />
              </div>
              <Button variant="ghost" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-muted/50 border-b">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">Service</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                    <td className="px-6 py-4 text-sm">{order.customer}</td>
                    <td className="px-6 py-4 text-sm">{order.service}</td>
                    <td className="px-6 py-4 text-sm font-semibold">{order.amount}</td>
                    <td className="px-6 py-4 text-sm">
                      <Badge 
                        variant={order.status === 'Completed' ? 'default' : (order.status === 'Processing' ? 'secondary' : 'outline')}
                        className="rounded-full"
                      >
                        {order.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{order.date}</td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
          <div className="p-4 border-t text-center">
            <Button variant="link" className="text-primary">View All Orders</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}