'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, Sparkles } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { categoriesApi, productsApi } from '@/lib/api';
import { ProductStatus } from '@/types';
import type { Category } from '@/types';

export default function NewProductPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('kg');
  const [stock, setStock] = useState('100');
  const [status, setStatus] = useState<ProductStatus>(ProductStatus.AVAILABLE);
  const [description, setDescription] = useState('');
  const [labTestLink, setLabTestLink] = useState('https://drive.google.com/file/d/19THCRmmjw3t0XAXZTczsVe8Wk4LYTk2I/view?usp=sharing');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCategories() {
      const response = await categoriesApi.getAll();
      if (response.success && response.data && response.data.length > 0) {
        setCategories(response.data);
        setCategoryId(response.data[0].id);
      }
    }

    loadCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const response = await productsApi.create({
      name,
      categoryId,
      description,
      price: Number(price),
      unit,
      stock: Number(stock),
      status,
      images: [],
      labTestLink: labTestLink || undefined,
    });

    if (response.success && response.data) {
      toast.success('Produk berhasil ditambahkan!');
      router.push('/farmer/products');
      return;
    }

    const errorMsg = response.message || 'Gagal menambahkan produk.';
    setError(errorMsg);
    toast.error(errorMsg);
    setLoading(false);
  };

  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="mb-6">
        <Link
          href="/farmer/dashboard"
          className="inline-flex items-center gap-1 text-sm text-coffee-text/50 hover:text-terracotta transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Farmer Dashboard
        </Link>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <p className="text-xs font-medium text-terracotta tracking-widest uppercase mb-1">
            Farmer Listing Creator
          </p>
          <h1 className="font-serif text-3xl font-bold text-coffee-dark mb-2">
            Create Single-Origin Commodity Listing
          </h1>
          <p className="text-sm text-coffee-text/60">
            Publish a new ingredient harvest to global B2B buyers.
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-cream-surface rounded-2xl border border-border-subtle p-6 md:p-8 space-y-5 shadow-card"
        >
          <div>
            <label className="block text-xs font-medium text-coffee-text/70 mb-1">
              Commodity / Ingredient Title
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sulawesi Single-Origin Cacao (Grade A)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text focus:outline-none focus:border-terracotta"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                Status / Availability
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProductStatus)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text focus:outline-none"
              >
                <option value="AVAILABLE">Available Now</option>
                <option value="PRE_ORDER">Pre-Order (Upcoming Harvest)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                Price (IDR)
              </label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 85000"
                className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                Unit
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text focus:outline-none"
              >
                <option value="kg">kg</option>
                <option value="ton">ton</option>
                <option value="pack">pack</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-coffee-text/70 mb-1">
              Available Stock ({unit})
            </label>
            <input
              type="number"
              required
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-coffee-text/70 mb-1">
              Link Sertifikat Hasil Uji Lab Produk
            </label>
            <input
              type="url"
              value={labTestLink}
              onChange={(e) => setLabTestLink(e.target.value)}
              placeholder="Contoh: https://drive.google.com/..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text focus:outline-none focus:border-terracotta"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-coffee-text/70 mb-1">
              Flavor Notes & Description
            </label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe fermentation period, tasting notes, altitude, and soil characteristics..."
              className="w-full p-3.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text resize-none focus:outline-none focus:border-terracotta"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || !categoryId}
              className="w-full py-3.5 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:bg-coffee-text/10"
            >
              {loading ? (
                <span>Publishing Listing...</span>
              ) : (
                <>
                  <Package size={16} />
                  <span>Publish Ingredient Listing</span>
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
