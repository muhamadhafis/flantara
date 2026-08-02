'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, ArrowLeft, Clock, CheckCircle2, Truck, XCircle, CheckCircle, ChevronRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { transactionsApi, usersApi } from '@/lib/api';
import type { Transaction, User } from '@/types';
import { TransactionStatus } from '@/types';

export default function BuyerOrdersPage() {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const userRes = await usersApi.getMe();
      if (!userRes.success || !userRes.data || userRes.data.role !== 'PEMBELI') {
        setLoading(false);
        return;
      }

      setUser(userRes.data);

      const ordersRes = await transactionsApi.getAll({ limit: 100 });
      if (ordersRes.success && ordersRes.data) {
        setOrders(ordersRes.data);
      }
      
      setLoading(false);
    }

    loadData();
  }, []);

  const handleCancelOrder = async (orderId: string) => {
    if (!confirm('Apakah Anda yakin ingin membatalkan pesanan ini?')) return;
    
    setUpdatingId(orderId);
    try {
      const res = await transactionsApi.updateStatus(orderId, TransactionStatus.CANCELLED);
      if (res.success && res.data) {
        toast.success('Pesanan berhasil dibatalkan');
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: TransactionStatus.CANCELLED } : o));
      } else {
        toast.error(res.message || 'Gagal membatalkan pesanan');
      }
    } catch (err) {
      toast.error('Terjadi kesalahan sistem');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCompleteOrder = async (orderId: string) => {
    if (!confirm('Pesanan sudah diterima dengan baik?')) return;
    
    setUpdatingId(orderId);
    try {
      const res = await transactionsApi.updateStatus(orderId, TransactionStatus.COMPLETED);
      if (res.success && res.data) {
        toast.success('Hore! Pesanan telah selesai.');
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: TransactionStatus.COMPLETED } : o));
      } else {
        toast.error(res.message || 'Gagal menyelesaikan pesanan');
      }
    } catch (err) {
      toast.error('Terjadi kesalahan sistem');
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusDisplay = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.PENDING: 
        return { icon: <Clock size={16} />, label: 'Menunggu Konfirmasi', color: 'bg-gold/10 text-gold border-gold/20' };
      case TransactionStatus.CONFIRMED: 
        return { icon: <CheckCircle2 size={16} />, label: 'Diproses', color: 'bg-blue-50 text-blue-600 border-blue-200' };
      case TransactionStatus.SHIPPED: 
        return { icon: <Truck size={16} />, label: 'Dikirim', color: 'bg-terracotta/10 text-terracotta border-terracotta/20' };
      case TransactionStatus.COMPLETED: 
        return { icon: <CheckCircle size={16} />, label: 'Selesai', color: 'bg-green-50 text-green-700 border-green-200' };
      case TransactionStatus.CANCELLED: 
        return { icon: <XCircle size={16} />, label: 'Dibatalkan', color: 'bg-red-50 text-red-600 border-red-200' };
      default: 
        return { icon: <Package size={16} />, label: status, color: 'bg-gray-100 text-gray-600' };
    }
  };

  if (loading) {
    return (
      <div className="editorial-container py-20 flex justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-terracotta border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="editorial-container py-20 text-center">
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Akses Ditolak</h1>
        <p className="text-sm text-coffee-text/60 mb-4">Anda harus login sebagai pembeli untuk melihat pesanan.</p>
        <Link href="/auth/login" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">
          Ke Halaman Login
        </Link>
      </div>
    );
  }

  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="mb-6">
        <Link
          href="/buyer/dashboard"
          className="inline-flex items-center gap-1 text-sm text-coffee-text/50 hover:text-terracotta transition-colors"
        >
          <ArrowLeft size={16} />
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="mb-8">
        <p className="text-xs font-medium text-terracotta tracking-widest uppercase mb-1">
          Riwayat Belanja
        </p>
        <h1 className="font-serif text-3xl font-bold text-coffee-dark mb-2">
          Pesanan Saya
        </h1>
        <p className="text-sm text-coffee-text/60">
          Pantau status pesanan Anda dan kelola transaksi yang sedang berjalan.
        </p>
      </div>

      <div className="space-y-4">
        {orders.length > 0 ? (
          orders.map((order) => {
            const display = getStatusDisplay(order.status);
            return (
              <div
                key={order.id}
                className="flex flex-col bg-cream-base rounded-2xl border border-border-subtle hover:shadow-card transition-shadow overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-border-subtle bg-cream-surface">
                  <div className="flex items-center gap-3">
                    <Package size={16} className="text-coffee-text/50" />
                    <span className="text-xs font-semibold text-coffee-dark">
                      {new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    <span className="hidden sm:inline text-xs text-coffee-text/40 font-mono">
                      #{order.id.slice(0, 8).toUpperCase()}
                    </span>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${display.color}`}>
                    {display.icon}
                    {display.label}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col sm:flex-row p-5 gap-5">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-border-subtle flex-shrink-0 relative">
                    {order.product?.images?.[0] ? (
                      <Image 
                        src={order.product.images[0]} 
                        alt={order.product.name} 
                        fill 
                        className="object-cover" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
                    )}
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-center">
                    <Link href={`/products/${order.product?.id || ''}`} className="group">
                      <h3 className="font-serif text-xl font-bold text-coffee-dark mb-1 group-hover:text-terracotta transition-colors">
                        {order.product?.name || 'Produk dihapus'}
                      </h3>
                    </Link>
                    <p className="text-sm text-coffee-text/60 mb-3">
                      Petani: <span className="font-medium text-coffee-dark">{order.product?.farmer?.user?.name || 'Tidak diketahui'}</span>
                    </p>
                    <p className="text-sm text-coffee-text/80">
                      {order.quantity} x {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(order.product?.price || 0))}
                    </p>
                  </div>

                  <div className="flex flex-col justify-end items-start sm:items-end sm:border-l border-t sm:border-t-0 border-border-subtle pt-4 sm:pt-0 sm:pl-5 gap-3">
                    <div>
                      <p className="text-xs text-coffee-text/60 sm:text-right mb-0.5">Total Belanja</p>
                      <p className="font-serif text-xl font-bold text-terracotta">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(order.totalPrice))}
                      </p>
                    </div>

                    {order.status === TransactionStatus.PENDING && (
                      <button
                        onClick={() => handleCancelOrder(order.id)}
                        disabled={updatingId === order.id}
                        className="px-4 py-2 rounded-lg border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50 transition-colors disabled:opacity-50"
                      >
                        {updatingId === order.id ? 'Memproses...' : 'Batalkan Pesanan'}
                      </button>
                    )}

                    {order.status === TransactionStatus.SHIPPED && (
                      <button
                        onClick={() => handleCompleteOrder(order.id)}
                        disabled={updatingId === order.id}
                        className="px-4 py-2 rounded-lg bg-cta-primary text-cream-base text-xs font-bold hover:bg-cta-primary-hover transition-colors shadow-sm disabled:opacity-50"
                      >
                        {updatingId === order.id ? 'Memproses...' : 'Pesanan Diterima'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-16 bg-cream-surface rounded-2xl border border-dashed border-border-medium">
            <span className="text-5xl mb-4 block">🛍️</span>
            <h3 className="font-serif text-xl font-bold text-coffee-dark mb-2">Belum ada pesanan</h3>
            <p className="text-sm text-coffee-text/60 mb-6">Anda belum pernah melakukan pemesanan apapun.</p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cta-primary text-cream-base font-bold text-sm hover:bg-cta-primary-hover transition-colors shadow-sm"
            >
              Mulai Belanja <ChevronRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
