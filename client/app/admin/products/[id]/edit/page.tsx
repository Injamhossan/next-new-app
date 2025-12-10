'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { MdArrowBack } from 'react-icons/md';
import Link from 'next/link';

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    price: 0,
    stock: 0,
    category: '',
    description: '',
    image: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${resolvedParams.id}`);
        setFormData({
          title: data.title,
          price: data.price,
          stock: data.stock,
          category: data.category,
          description: data.description,
          image: data.images[0] || '',
        });
      } catch (error) {
        console.error('Failed to fetch product', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [resolvedParams.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put(`/products/admin/${resolvedParams.id}`, {
        ...formData,
        images: formData.image ? [formData.image] : [],
      });
      router.push('/admin/products');
    } catch (error) {
      console.error('Failed to update product', error);
      alert('Failed to update product');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/admin/products" className="text-gray-400 hover:text-white mb-6 inline-flex items-center">
        <MdArrowBack className="mr-2" /> Back to Products
      </Link>
      
      <h1 className="text-3xl font-bold text-white mb-8">Edit Product</h1>
      
      <form onSubmit={handleSubmit} className="bg-surface p-8 rounded-xl border border-white/5 space-y-6">
        <div>
          <label className="block text-gray-400 text-sm mb-2">Product Title</label>
          <input
            type="text"
            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Price ($)</label>
            <input
              type="number"
              className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              required
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">Stock</label>
            <input
              type="number"
              className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Category</label>
          <input
            type="text"
            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Image URL</label>
          <input
            type="text"
            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">Description</label>
          <textarea
            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary h-32"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition-colors"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}
