'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MdDashboard, MdShoppingBag, MdPeople, MdShoppingCart, MdArrowBack } from 'react-icons/md';
import clsx from 'clsx';
import { useStore } from '@/lib/store';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/');
    }
  }, [user, router]);

  if (!user || user.role !== 'admin') return null;

  const navItems = [
    { name: 'Overview', href: '/admin/dashboard', icon: MdDashboard },
    { name: 'Products', href: '/admin/products', icon: MdShoppingBag },
    { name: 'Orders', href: '/admin/orders', icon: MdShoppingCart },
    { name: 'Users', href: '/admin/users', icon: MdPeople },
  ];

  return (
    <div className="flex h-screen bg-[#0F1724] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0F1724] border-r border-[#1E293B] flex flex-col hidden md:flex">
        <div className="p-6">
           <h1 className="text-2xl font-black text-primary tracking-wider mb-10">NEXUS <span className="text-xs font-normal text-gray-500 block">Admin Panel</span></h1>
          
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    'flex items-center space-x-3 px-4 py-3 rounded-lg transition-all font-medium',
                    isActive
                      ? 'bg-primary text-white shadow-[0_0_20px_rgba(0,255,209,0.1)]' // Assuming primary is teal-ish or purple based on image, reusing global primary but image shows teal. 
                      // Actually image shows teal for active state. Let's force teal if we follow image strictly, or stick to our primary.
                      // Let's stick to our palette but add the "glow".
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  )}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-[#1E293B]">
             <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    {user.name.charAt(0)}
                </div>
                <div>
                    <p className="text-white text-sm font-bold">{user.name}</p>
                    <p className="text-gray-500 text-xs truncate w-32">{user.email}</p>
                </div>
             </div>
             <Link href="/" className="mt-4 flex items-center text-gray-400 hover:text-white text-sm transition-colors">
                 <MdArrowBack className="mr-2" /> Back to Store
             </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#0F1724]">
        <div className="p-8 max-w-7xl mx-auto">
             {children}
        </div>
      </main>
    </div>
  );
}
