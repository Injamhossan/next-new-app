'use client';

import { useStore } from '@/lib/store';
import Link from 'next/link';
import { MdDelete, MdAdd, MdRemove, MdArrowForward } from 'react-icons/md';
import Image from 'next/image';

export default function CartPage() {
  const { cart, removeFromCart, addToCart } = useStore();

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const increaseQty = (item: any) => {
    addToCart({ ...item, qty: 1 });
  };

  const decreaseQty = (item: any) => {
    if (item.qty > 1) {
      addToCart({ ...item, qty: -1 });
    } else {
      removeFromCart(item.product);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-white mb-4">Your Cart is Empty</h2>
        <p className="text-gray-400 mb-8">Looks like you haven't added anything yet.</p>
        <Link href="/shop" className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-full transition-all">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.product} className="bg-surface rounded-xl p-6 border border-white/5 flex items-center shadow-md">
              <div className="h-20 w-20 bg-gray-900 rounded-lg overflow-hidden flex-shrink-0">
                  {item.image ? (
                     <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : <div className="w-full h-full bg-gray-800" />}
              </div>
              <div className="ml-6 flex-grow">
                <Link href={`/shop/${item.product}`} className="text-lg font-bold text-white hover:text-primary transition-colors">
                  {item.name}
                </Link>
                <p className="text-gray-400 text-sm mt-1">${item.price}</p>
              </div>
              
              <div className="flex items-center space-x-4">
                 <div className="flex items-center bg-background rounded-lg border border-white/10">
                    <button onClick={() => decreaseQty(item)} className="p-2 hover:text-primary transition-colors"><MdRemove /></button>
                    <span className="px-2 text-white font-bold">{item.qty}</span>
                    <button onClick={() => increaseQty(item)} className="p-2 hover:text-primary transition-colors"><MdAdd /></button>
                 </div>
                 <button onClick={() => removeFromCart(item.product)} className="text-red-500 hover:text-red-400 p-2">
                    <MdDelete size={20} />
                 </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-surface rounded-xl p-8 border border-white/5 shadow-lg sticky top-24">
            <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>Calculated at next step</span>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between text-white font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            
            <Link href="/checkout" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-primary/20">
               <span>Proceed to Checkout</span>
               <MdArrowForward />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
