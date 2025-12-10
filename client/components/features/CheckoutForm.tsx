'use client';

import { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useStore } from '@/lib/store';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

const CheckoutForm = ({ clientSecret, amount }: { clientSecret: string, amount: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const { cart, user, clearCart } = useStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setProcessing(true);

    const { error: submitError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/success`,
      },
      redirect: 'if_required',
    });

    if (submitError) {
      setError(submitError.message || 'Payment failed');
      setProcessing(false);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      // Create Order in Backend
      try {
        await api.post('/orders', {
          orderItems: cart,
          shippingAddress: {
             address: '123 Test St', // Should be dynamic in real form
             city: 'Test City',
             postalCode: '12345',
             country: 'Test Country',
          },
          paymentMethod: 'Stripe',
          itemsPrice: amount,
          taxPrice: 0,
          shippingPrice: 0,
          totalPrice: amount,
        });
        clearCart();
        router.push('/profile?success=true'); // Or success page
      } catch (err) {
        console.error('Order creation failed', err);
        setError('Payment succeeded but order creation failed. Contact support.');
      } finally {
        setProcessing(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      {error && <div className="text-red-500 text-sm">{error}</div>}
      <button
        disabled={!stripe || processing}
        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg"
      >
        {processing ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
      </button>
    </form>
  );
};

export default CheckoutForm;
