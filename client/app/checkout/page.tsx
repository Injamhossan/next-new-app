'use client';

import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useStore } from '@/lib/store';
import api from '@/lib/api';
import CheckoutForm from '@/components/features/CheckoutForm';
import { useRouter } from 'next/navigation';

// Replace with your actual publishable key or env var
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_51Pq...'); 
// Note: In real app, put this in .env.local: NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

export default function CheckoutPage() {
  const { cart, user } = useStore();
  const [clientSecret, setClientSecret] = useState('');
  const router = useRouter();
  
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  useEffect(() => {
    if (!user) {
      router.push('/login?redirect=/checkout');
      return;
    }
    if (cart.length === 0) {
      router.push('/cart');
      return;
    }

    // Create PaymentIntent
    const createIntent = async () => {
      try {
        const { data } = await api.post('/payment/create-payment-intent', {
          amount: Math.round(total * 100), // cents
          currency: 'usd',
        });
        setClientSecret(data.clientSecret);
      } catch (error) {
         console.error('Failed to init payment', error);
      }
    };
    
    createIntent();
  }, [cart, total, user, router]);

  if (!clientSecret) {
    return <div className="text-white text-center py-20">Initializing Checkout...</div>;
  }

  const appearance = {
    theme: 'night' as const,
    variables: {
      colorPrimary: '#4A00E0',
      colorBackground: '#1E293B',
      colorText: '#ffffff',
    },
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">Secure Checkout</h1>
      <div className="bg-surface p-8 rounded-2xl border border-white/5 shadow-xl">
        <Elements options={{ clientSecret, appearance }} stripe={stripePromise}>
          <CheckoutForm clientSecret={clientSecret} amount={total} />
        </Elements>
      </div>
    </div>
  );
}
