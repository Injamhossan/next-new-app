'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md';
import api from '@/lib/api';

interface Product {
  _id: string;
  title: string;
  price: number;
  stock: number;
  category: string;
}

export default function ProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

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

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/admin/${id}`);
        setProducts(products.filter((product) => product._id !== id));
      } catch (error) {
        console.error('Failed to delete product', error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Products</h1>
        <Link
          href="/admin/products/add"
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <MdAdd />
          <span>Add Product</span>
        </Link>
      </div>

      <div className="bg-surface rounded-xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-sm uppercase px-6 py-4">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map((product) => (
                <tr key={product._id} className="text-gray-300 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs">{product._id}</td>
                  <td className="px-6 py-4 font-semibold text-white">{product.title}</td>
                  <td className="px-6 py-4">${product.price}</td>
                  <td className="px-6 py-4">{product.stock}</td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-3">
                      <Link href={`/admin/products/${product._id}/edit`} className="text-blue-400 hover:text-blue-300">
                        <MdEdit size={20} />
                      </Link>
                      <button onClick={() => handleDelete(product._id)} className="text-red-400 hover:text-red-300">
                        <MdDelete size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
