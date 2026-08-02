'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, Plus, Edit2, Trash2, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { farmersApi, productsApi, usersApi } from '@/lib/api';
import type { Farmer, Product } from '@/types';

export default function ManageProductsPage() {
  const [farmer, setFarmer] = useState<Farmer | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function loadFarmerData() {
      setLoading(true);
      const userRes = await usersApi.getMe();
      if (!userRes.success || !userRes.data?.farmer) {
        setLoading(false);
        return;
      }

      const farmerProfile = userRes.data.farmer;
      setFarmer(farmerProfile);

      const productsRes = await productsApi.getAll({ farmerId: farmerProfile.id, limit: 100 });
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
      <div className="editorial-container py-20 flex justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-terracotta border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!farmer) {
    return (
      <div className="editorial-container py-20 text-center">
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Access Denied</h1>
        <p className="text-sm text-coffee-text/60 mb-4">You must be logged in as a farmer to view this page.</p>
        <Link href="/auth/login" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">
          Go to Login
        </Link>
      </div>
    );
  }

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

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-terracotta tracking-widest uppercase mb-1">
            Product Management
          </p>
          <h1 className="font-serif text-3xl font-bold text-coffee-dark mb-2">
            Manage Produk
          </h1>
          <p className="text-sm text-coffee-text/60">
            Control your inventory, update prices, or add new listings.
          </p>
        </div>
        <div>
          <Link
            href="/farmer/products/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover transition-colors shadow-sm"
          >
            <Plus size={16} />
            Tambah Produk
          </Link>
        </div>
      </div>

      <div className="bg-cream-surface rounded-2xl border border-border-subtle p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6 text-coffee-dark">
          <Package size={20} className="text-terracotta" />
          <h2 className="font-serif text-xl font-bold">Daftar Produk ({products.length})</h2>
        </div>

        <div className="space-y-4">
          {products.length > 0 ? (
            products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl bg-cream-base border border-border-subtle hover:shadow-card transition-all gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-serif text-lg font-bold text-coffee-dark">{product.name}</h3>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-terracotta/10 text-terracotta font-semibold tracking-wide">
                      {product.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-coffee-text/70">
                    <p>
                      <span className="font-medium text-coffee-dark">Stock:</span> {product.stock} {product.unit}
                    </p>
                    <div className="w-1 h-1 rounded-full bg-border-medium hidden md:block" />
                    <p>
                      <span className="font-medium text-coffee-dark">Harga:</span> Rp {Number(product.price).toLocaleString()} / {product.unit}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 pt-4 md:pt-0 border-t border-border-subtle md:border-t-0 md:pl-4 md:border-l">
                  <Link
                    href={`/farmer/products/${product.id}/edit`}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cream-surface text-coffee-dark text-xs font-semibold border border-border-subtle hover:border-terracotta hover:text-terracotta transition-colors"
                    title="Edit Product"
                  >
                    <Edit2 size={14} /> Edit
                  </Link>
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cream-surface text-red-600 text-xs font-semibold border border-red-100 hover:border-red-500 hover:bg-red-50 transition-colors"
                    title="Delete Product"
                  >
                    <Trash2 size={14} /> Hapus
                  </button>
                  <Link
                    href={`/products/${product.slug || product.id}`}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-coffee-dark text-cream-base text-xs font-semibold hover:bg-coffee-dark/90 transition-colors"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-cream-base rounded-xl border border-dashed border-border-medium">
              <span className="text-4xl mb-4 block">🌱</span>
              <h3 className="font-serif text-lg font-bold text-coffee-dark mb-1">Belum ada produk</h3>
              <p className="text-sm text-coffee-text/60 mb-6">Anda belum memiliki produk apapun di etalase Anda.</p>
              <Link
                href="/farmer/products/new"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover transition-colors shadow-sm"
              >
                <Plus size={16} />
                Tambah Produk
              </Link>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Hapus Produk"
        message="Apakah Anda yakin ingin menghapus produk ini? Aksi ini tidak dapat dibatalkan dan data akan hilang selamanya."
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
