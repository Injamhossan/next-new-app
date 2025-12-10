'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { MdAttachMoney, MdShoppingCart, MdPeople, MdWarning } from 'react-icons/md';
import Link from 'next/link';

interface Analytics {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalUsers: number;
  lowStockProducts: { _id: string; title: string; stock: number }[];
}

export default function DashboardOverview() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const { data } = await api.get('/admin/analytics');
        setAnalytics(data);
      } catch (error) {
        console.error('Failed to fetch analytics', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <div>Loading Analytics...</div>;
  if (!analytics) return <div>Error loading analytics</div>;

  const stats = [
    { label: 'Total Sales', value: `$${analytics.totalSales.toFixed(2)}`, icon: MdAttachMoney, color: 'bg-green-500/20 text-green-500' },
    { label: 'Total Orders', value: analytics.totalOrders, icon: MdShoppingCart, color: 'bg-blue-500/20 text-blue-500' },
    { label: 'Total Users', value: analytics.totalUsers, icon: MdPeople, color: 'bg-purple-500/20 text-purple-500' },
    { label: 'Products', value: analytics.totalProducts, icon: MdWarning, color: 'bg-orange-500/20 text-orange-500' },
  ];

  return (
    <div>
      <div className="mb-8">
         <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
         <p className="text-gray-400">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-[#1E293B] p-6 rounded-xl border border-white/5 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Icon size={64} />
               </div>
              <div className="flex items-start justify-between mb-4 relative z-10">
                 <div>
                    <h3 className="text-gray-400 text-sm font-medium">{stat.label}</h3>
                    <p className="text-2xl font-bold text-white mt-2">{stat.value}</p>
                 </div>
                 <div className={`p-3 rounded-xl ${stat.color} bg-opacity-20`}>
                   <Icon size={24} />
                 </div>
              </div>
              <div className="flex items-center text-xs text-green-400 font-medium">
                  <span>+12.5%</span> <span className="text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders */}
          <div className="lg:col-span-2 bg-[#1E293B] rounded-xl border border-white/5 p-6">
              <h2 className="text-xl font-bold text-white mb-6">Recent Orders</h2>
               <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-[#0F1724] rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                          <div className="flex items-center space-x-4">
                              <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                                  #{i}
                              </div>
                              <div>
                                  <p className="text-white font-medium">Order #{1000 + i}</p>
                                  <p className="text-gray-400 text-xs">Customer Name</p>
                              </div>
                          </div>
                          <div className="text-right">
                              <p className="text-white font-bold">$299.99</p>
                              <span className="text-xs bg-yellow-500/10 text-yellow-500 px-2 py-1 rounded-full">Processing</span>
                          </div>
                      </div>
                  ))}
               </div>
          </div>

          {/* Low Stock Alert */}
          <div className="lg:col-span-1 bg-[#1E293B] rounded-xl border border-white/5 p-6">
            <div className="flex items-center space-x-2 text-yellow-500 mb-6">
                <MdWarning size={24} />
                <h2 className="text-xl font-bold text-white">Low Stock Alert</h2>
            </div>
            
            <div className="space-y-4">
                {analytics.lowStockProducts.length > 0 ? analytics.lowStockProducts.map((product) => (
                  <div key={product._id} className="flex items-center p-3 bg-[#0F1724] rounded-lg border border-white/5">
                      <div className="h-12 w-12 bg-gray-800 rounded-lg mr-4 flex-shrink-0"></div>
                      <div className="flex-grow">
                          <p className="text-white font-medium text-sm line-clamp-1">{product.title}</p>
                          <p className="text-gray-400 text-xs">Stock: <span className="text-red-400 font-bold">{product.stock}</span></p>
                      </div>
                      <Link href={`/admin/products/${product._id}/edit`} className="text-primary hover:text-white text-xs border border-primary/30 px-2 py-1 rounded">
                          Restock
                      </Link>
                  </div>
                )) : (
                    <div className="text-gray-400 text-center py-4">No low stock items</div>
                )}
            </div>
          </div>
      </div>
    </div>
  );
}
