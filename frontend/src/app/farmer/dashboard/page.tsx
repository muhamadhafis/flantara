'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, Globe2, Award, Plus, Sparkles, CheckCircle2, ArrowRight, Edit2, Trash2, Camera, CloudSun, BarChart3 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { farmersApi, productsApi, usersApi } from '@/lib/api';
import { getFarmerTrustTier } from '@/lib/utils/trustTier';
import type { Farmer, Product } from '@/types';

export default function FarmerDashboardPage() {
  const [farmer, setFarmer] = useState<Farmer | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function loadFarmerData() {
      setLoading(true);
      const userRes = await usersApi.getMe();
      if (!userRes.success || !userRes.data?.farmer) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      const farmerProfile = {
        ...userRes.data.farmer,
        user: { name: userRes.data.name, id: userRes.data.id, avatar: userRes.data.avatar }
      };
      setFarmer(farmerProfile);

      const productsRes = await productsApi.getAll({ farmerId: farmerProfile.id, limit: 20 });
      if (productsRes.success && productsRes.data) {
        setProducts(productsRes.data);
      }

      setLoading(false);
    }

    loadFarmerData();
  }, []);

  const handleDeleteProduct = (productId: string) => {
    setProductToDelete(productId);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    
    setIsDeleting(true);
    try {
      const res = await productsApi.delete(productToDelete);
      if (res.success) {
        setProducts(products.filter(p => p.id !== productToDelete));
        toast.success('Produk berhasil dihapus');
      } else {
        toast.error(res.message || 'Gagal menghapus produk');
      }
    } catch (err: any) {
      toast.error('Terjadi kesalahan yang tidak terduga');
    } finally {
      setIsDeleting(false);
      setDeleteModalOpen(false);
      setProductToDelete(null);
    }
  };

  if (loading) {
    return (
      <div className="editorial-container py-20">
        <div className="space-y-4">
          <div className="h-8 w-48 rounded-lg bg-coffee-dark/5 animate-pulse" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-28 rounded-3xl bg-coffee-dark/5 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !farmer) {
    return (
      <div className="editorial-container py-20 text-center">
        <span className="text-4xl mb-4 block">🔒</span>
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Farmer dashboard unavailable</h1>
        <p className="text-sm text-coffee-text/60 mb-4">Please sign in as a farmer to access your dashboard.</p>
        <Link href="/auth/login" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">
          ← Go to Login
        </Link>
      </div>
    );
  }

  const trustTier = getFarmerTrustTier(farmer);

  return (
    <div className="editorial-container py-8 md:py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-terracotta tracking-widest uppercase">Farmer Portal</span>
            <TrustBadge tier={trustTier} size="sm" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-coffee-dark">
            {farmer.farmName}
          </h1>
          <p className="text-sm text-coffee-text/60">
            Welcome back, {farmer.user.name} • {farmer.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/farmer/quality-scanner"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-terracotta text-white font-bold text-xs shadow-md hover:bg-terracotta/90 transition-all scale-105"
          >
            <Camera size={15} />
            Analisis Produk
          </Link>
          <Link
            href="/farmer/story"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gold/15 text-coffee-dark font-medium text-xs border border-gold/30 hover:bg-gold/20 transition-colors"
          >
            <Sparkles size={13} className="text-gold" />
            AI Story
          </Link>
          <Link
            href="/tools/weather"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cream-surface border border-border-medium text-coffee-dark font-medium text-xs hover:border-terracotta transition-colors"
          >
            <CloudSun size={13} className="text-terracotta" />
            Cuaca BMKG
          </Link>
          <Link
            href="/tools/benchmark"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cream-surface border border-border-medium text-coffee-dark font-medium text-xs hover:border-terracotta transition-colors"
          >
            <BarChart3 size={13} className="text-terracotta" />
            Benchmark Harga
          </Link>
          <Link
            href="/farmer/export-readiness"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cream-surface border border-border-medium text-coffee-dark font-medium text-xs hover:border-terracotta transition-colors"
          >
            <Globe2 size={13} />
            Ekspor
          </Link>
          <Link
            href="/farmer/products/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-coffee-dark text-cream-base font-medium text-xs hover:bg-coffee-dark/90 transition-colors"
          >
            <Plus size={15} />
            Add Listing
          </Link>
        </div>
      </div>

      {/* Top Stat Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-10">
        {[
          { label: 'Active Listings', value: products.length.toString(), icon: Package, href: '#listings' },
          { label: 'Export Readiness', value: '78%', icon: Globe2, href: '/farmer/export-readiness' },
          { label: 'Trust Tier', value: trustTier, icon: Award, href: '#' },
          { label: 'Pending Inquiries', value: '4', icon: Sparkles, href: '#' },
        ].map((stat, i) => (
          <motion.a
            key={stat.label}
            href={stat.href}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="bg-cream-surface rounded-xl border border-border-subtle p-4 md:p-5 hover:shadow-card transition-all block"
          >
            <div className="flex items-center justify-between mb-2 md:mb-3">
              <span className="text-[10px] md:text-xs text-coffee-text/50 font-medium leading-tight">{stat.label}</span>
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                <stat.icon size={14} className="text-terracotta" />
              </div>
            </div>
            <p className="font-serif text-xl md:text-2xl font-bold text-coffee-dark">{stat.value}</p>
          </motion.a>
        ))}
      </div>

      {/* Grid Layout: Current Listings & Export Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Current Listings (2 Cols) */}
        <div id="listings" className="lg:col-span-2 bg-cream-surface rounded-2xl border border-border-subtle p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-bold text-coffee-dark">Current Listings</h2>
            <Link href="/farmer/products/new" className="text-xs font-medium text-terracotta hover:underline flex items-center gap-1">
              + New Listing <ArrowRight size={12} />
            </Link>
          </div>

          <div className="space-y-4">
            {products.length > 0 ? (
              products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-cream-base border border-border-subtle"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-serif text-base font-semibold text-coffee-dark">{product.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-terracotta/10 text-terracotta font-medium">
                        {product.status}
                      </span>
                    </div>
                    <p className="text-xs text-coffee-text/60">
                      Stock: {product.stock} {product.unit} • Price: Rp {Number(product.price).toLocaleString()} / {product.unit}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/farmer/products/${product.id}/edit`}
                      className="p-2 rounded-lg bg-cream-surface text-coffee-dark border border-border-subtle hover:border-terracotta hover:text-terracotta transition-colors"
                      title="Edit Product"
                    >
                      <Edit2 size={16} />
                    </Link>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="p-2 rounded-lg bg-cream-surface text-coffee-dark border border-border-subtle hover:border-red-500 hover:text-red-500 hover:bg-red-50 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 size={16} />
                    </button>
                    <Link
                      href={`/products/${product.slug || product.id}`}
                      className="px-3 py-1.5 rounded-lg bg-cta-primary text-cream-base text-xs font-medium hover:bg-cta-primary-hover transition-colors"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <span className="text-3xl mb-3 block">🌱</span>
                <p className="text-sm text-coffee-text/60">No products listed yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* Side Panel: Export & Story Status */}
        <div className="space-y-6">
          {/* Export Status */}
          <div className="bg-cream-surface rounded-2xl border border-border-subtle p-6">
            <h2 className="font-serif text-lg font-bold text-coffee-dark mb-2 flex items-center gap-2">
              <Globe2 size={18} className="text-terracotta" />
              Export Readiness
            </h2>
            <p className="text-xs text-coffee-text/60 mb-4">Target: Singapore (78% Complete)</p>

            <div className="w-full bg-coffee-text/10 h-2 rounded-full overflow-hidden mb-4">
              <div className="bg-terracotta h-full w-[78%]" />
            </div>

            <Link
              href="/farmer/export-readiness"
              className="w-full py-2.5 rounded-xl border border-terracotta text-terracotta text-xs font-semibold hover:bg-terracotta/5 transition-colors flex items-center justify-center gap-1"
            >
              Complete Requirements
              <ArrowRight size={12} />
            </Link>
          </div>

          {/* AI Story Generator Card */}
          <div className="bg-coffee-dark text-cream-base rounded-2xl p-6 relative overflow-hidden">
            <Sparkles size={20} className="text-gold mb-3" />
            <h3 className="font-serif text-lg font-bold mb-2">Farmer Origin Story</h3>
            <p className="text-xs text-cream-base/70 leading-relaxed mb-4">
              Generate an editorial AI origin story guaranteed against hallucinations to attract international chefs.
            </p>
            <div className="flex items-center gap-2 mb-4 text-[11px] text-gold">
              <CheckCircle2 size={12} />
              Zero Hallucination Guarantee
            </div>
            <Link
              href="/farmer/story"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-gold text-coffee-dark text-xs font-semibold hover:bg-gold/90 transition-colors"
            >
              Generate Story
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Hapus Produk"
        message="Apakah Anda yakin ingin menghapus produk ini dari etalase Anda? Aksi ini tidak dapat dibatalkan."
        confirmText="Ya, Hapus Produk"
        cancelText="Batal"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModalOpen(false)}
        isLoading={isDeleting}
        isDestructive={true}
      />
    </div>
  );
}
