'use client';

import { useEffect, useState } from 'react';
import Hero from '@/components/features/Hero';
import ProductCard from '@/components/ui/ProductCard';
import api from '@/lib/api';

interface Product {
  _id: string;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: string;
  stock: number;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen">
      <Hero />
      
      <section id="featured" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
           <div>
              <span className="text-accent text-sm font-bold tracking-widest uppercase">Curated Collection</span>
              <h2 className="text-4xl font-bold text-white mt-2">Featured Products</h2>
           </div>
           <a href="/shop" className="text-primary hover:text-accent font-semibold transition-colors">View All &rarr;</a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 bg-surface rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
