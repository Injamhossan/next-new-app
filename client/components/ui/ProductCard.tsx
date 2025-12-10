'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MdShoppingCart } from 'react-icons/md';
import { useStore } from '@/lib/store';

interface ProductProps {
  product: {
    _id: string;
    title: string;
    price: number;
    images: string[];
    category: string;
    stock: number;
  };
}

const ProductCard = ({ product }: ProductProps) => {
  const { addToCart } = useStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-surface/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/5 group hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-[0_0_30px_rgba(74,0,224,0.15)] flex flex-col h-full"
    >
      <Link href={`/shop/${product._id}`} className="block relative flex-grow">
        <div className="relative aspect-[4/5] w-full bg-gray-900 overflow-hidden">
             {product.images && product.images.length > 0 ? (
                <div className="w-full h-full">
                    <img
                     src={product.images[0]}
                     alt={product.title}
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                </div>
             ) : (
                <div className="w-full h-full flex items-center justify-center bg-surface border-b border-white/5">
                    <MdShoppingCart className="text-white/10 text-6xl" />
                </div>
             )}
             
             {/* Overlay Actions */}
             <div className="absolute bottom-4 left-4 right-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out z-10">
                 <button
                    onClick={handleAddToCart}
                    className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center space-x-2 hover:bg-accent transition-colors shadow-lg"
                  >
                    <MdShoppingCart />
                    <span>Quick Add</span>
                  </button>
             </div>

             <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/10">
                {product.category}
             </div>
        </div>
        
        <div className="p-5">
          <div className="mb-2">
             <h3 className="text-lg font-bold text-white leading-tight group-hover:text-primary transition-colors line-clamp-2">{product.title}</h3>
          </div>
          <div className="flex justify-between items-center mt-4">
             <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">${product.price.toFixed(2)}</span>
             {product.stock <= 5 && product.stock > 0 && (
                <span className="text-xs text-orange-400 font-mono">Only {product.stock} left</span>
             )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
