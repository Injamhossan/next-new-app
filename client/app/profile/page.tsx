'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import api from '@/lib/api';
import Link from 'next/link';

interface Order {
  _id: string;
  createdAt: string;
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  orderItems: {
    name: string;
    image: string;
  }[];
}

export default function ProfilePage() {
  const { user, logout } = useStore();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (error) {
        console.error('Failed to fetch orders', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-white mb-8">My Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* User Info Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-surface rounded-xl p-6 border border-white/5 shadow-lg">
            <div className="h-24 w-24 bg-primary/20 rounded-full flex items-center justify-center text-primary text-3xl font-bold mb-4 mx-auto">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-bold text-white text-center">{user.name}</h2>
            <p className="text-gray-400 text-center text-sm mb-6">{user.email}</p>
            
            <button
              onClick={() => { logout(); router.push('/'); }}
              className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold py-2 rounded-lg transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Order History */}
        <div className="md:col-span-3">
          <h2 className="text-2xl font-bold text-white mb-6">Order History</h2>
          
          {loading ? (
             <div className="text-gray-400">Loading orders...</div>
          ) : orders.length === 0 ? (
             <div className="bg-surface rounded-xl p-8 border border-white/5 text-center">
                <p className="text-gray-400 mb-4">You haven't placed any orders yet.</p>
                <Link href="/shop" className="text-primary hover:text-accent font-semibold">Start Shopping</Link>
             </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="bg-surface rounded-xl p-6 border border-white/5 shadow-md flex flex-col md:flex-row justify-between items-center">
                   <div className="flex items-center space-x-4 mb-4 md:mb-0 w-full md:w-auto overflow-hidden">
                       <div className="flex -space-x-2">
                           {order.orderItems.slice(0, 3).map((item, idx) => (
                               <div key={idx} className="h-10 w-10 rounded-full border-2 border-surface bg-gray-800 overflow-hidden relative">
                                   {item.image ? <img src={item.image} alt={item.name} className="h-full w-full object-cover" /> : null}
                               </div>
                           ))}
                           {order.orderItems.length > 3 && (
                               <div className="h-10 w-10 rounded-full border-2 border-surface bg-gray-700 flex items-center justify-center text-xs text-white">
                                   +{order.orderItems.length - 3}
                               </div>
                           )}
                       </div>
                       <div>
                           <p className="text-white font-bold">Order #{order._id.substring(user._id.length - 6)}</p>
                           <p className="text-gray-400 text-xs">{new Date(order.createdAt).toLocaleDateString()}</p>
                       </div>
                   </div>
                   
                   <div className="flex items-center space-x-6 w-full md:w-auto justify-between md:justify-end">
                       <div className="text-right">
                           <p className="text-sm text-gray-400">Total</p>
                           <p className="text-white font-bold">${order.totalPrice.toFixed(2)}</p>
                       </div>
                       <div className="text-right">
                           <p className="text-sm text-gray-400">Status</p>
                           <span className={`text-xs font-bold px-2 py-1 rounded-full ${order.isPaid ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                               {order.isPaid ? 'Paid' : 'Pending'}
                           </span>
                       </div>
                       <Link href={`/orders/${order._id}`} className="px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 text-sm transition-colors">
                           View
                       </Link>
                   </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
