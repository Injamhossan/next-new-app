'use client';

import { useEffect, useState, use } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { MdShoppingCart, MdArrowBack } from 'react-icons/md';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { useStore } from '@/lib/store';
import Link from 'next/link';

interface Product {
  _id: string;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: string;
  stock: number;
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  // Use React.use to unwrap params in Next.js 15+ (although client component usually receives params directly in prop, 
  // Next 15 requires awaiting params if accessing in async way or using `use`). 
  // However, for Client Components, params is a Promise in recent versions or prop in older.
  // We'll assume typical Next 15 client component usage: `use(params)` or wait for it.
  // Actually, for client component, it receives params as prop. But recently it changed to Promise.
  // I'll stick to `use(params)` pattern which allows standard handling.
  
  const resolvedParams = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${resolvedParams.id}`);
        setProduct(data);
      } catch (error) {
        console.error('Product not found', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [resolvedParams.id]);

  if (loading) return <div className="text-white text-center py-20">Loading...</div>;
  if (!product) return <div className="text-white text-center py-20">Product not found</div>;

  const handleAddToCart = () => {
    addToCart({
      product: product._id,
      name: product.title,
      price: product.price,
      image: product.images[0],
      qty: 1,
      stock: product.stock,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
        <MdArrowBack className="mr-2" /> Back to Shop
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div className="bg-surface rounded-2xl overflow-hidden p-8 border border-white/5">
             {/* Using simple img tag for external urls or flexible handling */}
             {product.images && product.images.length > 0 ? (
               <motion.img 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={product.images[0]} 
                alt={product.title} 
                className="w-full h-auto object-cover rounded-lg"
               />
             ) : (
                <div className="h-96 w-full bg-gray-800 flex items-center justify-center">No Image</div>
             )}
        </div>

        {/* Details */}
        <div>
          <span className="text-accent text-sm font-bold tracking-widest uppercase">{product.category}</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">{product.title}</h1>
          <p className="text-3xl font-bold text-primary mb-6">${product.price}</p>
          
          <div className="prose prose-invert max-w-none mb-8 text-gray-300">
            <p>{product.description}</p>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full md:w-auto bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-primary/25 transition-all flex items-center justify-center space-x-3"
          >
            <MdShoppingCart size={24} />
            <span>Add to Cart</span>
          </button>
          
          <div className="mt-8 border-t border-white/10 pt-6">
             <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span className={product.stock > 0 ? "text-green-400" : "text-red-400"}>
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
                <span>•</span>
                <span>Category: {product.category}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
