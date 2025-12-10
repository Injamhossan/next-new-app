'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MdShoppingCart, MdPerson, MdMenu, MdClose } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/lib/store';
import clsx from 'clsx';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { cart, user, logout } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav
      className={clsx(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled ? 'bg-background/80 backdrop-blur-md shadow-lg border-b border-white/5' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              NextFutura
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link href="/" className="hover:text-accent transition-colors">Home</Link>
              <Link href="/shop" className="hover:text-accent transition-colors">Shop</Link>
              {user?.role === 'admin' && (
                <Link href="/admin/dashboard" className="hover:text-accent transition-colors">Admin</Link>
              )}
            </div>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/cart" className="relative hover:text-accent transition-colors">
              <MdShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            
            <div className="relative group">
               <Link href={user ? "/profile" : "/login"} className="hover:text-accent transition-colors">
                 <MdPerson size={24} />
               </Link>
               {user && (
                 <div className="absolute right-0 mt-2 w-48 bg-surface border border-white/10 rounded-md shadow-lg py-2 hidden group-hover:block transition-all opacity-0 group-hover:opacity-100">
                    <div className="px-4 py-2 border-b border-white/10 text-sm text-gray-400">
                        Hello, {user.name}
                    </div>
                    <button onClick={logout} className="w-full text-left px-4 py-2 text-sm hover:bg-white/5 hover:text-accent">
                        Logout
                    </button>
                 </div>
               )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-b border-white/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" className="block px-3 py-2 rounded-md hover:bg-white/5 hover:text-accent">Home</Link>
              <Link href="/shop" className="block px-3 py-2 rounded-md hover:bg-white/5 hover:text-accent">Shop</Link>
              <Link href="/cart" className="block px-3 py-2 rounded-md hover:bg-white/5 hover:text-accent">Cart ({cartCount})</Link>
              {user ? (
                 <>
                   <Link href="/profile" className="block px-3 py-2 rounded-md hover:bg-white/5 hover:text-accent">Profile</Link>
                   <button onClick={logout} className="w-full text-left px-3 py-2 rounded-md hover:bg-white/5 hover:text-accent">Logout</button>
                 </>
              ) : (
                 <Link href="/login" className="block px-3 py-2 rounded-md hover:bg-white/5 hover:text-accent">Login</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
