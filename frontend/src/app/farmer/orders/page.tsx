'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ArrowLeft, Clock, CheckCircle2, Truck, XCircle, CheckCircle, ChevronDown } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { transactionsApi, usersApi } from '@/lib/api';
import type { Transaction, Farmer } from '@/types';
import { TransactionStatus } from '@/types';

const STATUS_OPTIONS = [
  { value: TransactionStatus.PENDING, label: 'Menunggu Konfirmasi' },
  { value: TransactionStatus.CONFIRMED, label: 'Diproses' },
  { value: TransactionStatus.SHIPPED, label: 'Dikirim' },
  { value: TransactionStatus.COMPLETED, label: 'Selesai' },
  { value: TransactionStatus.CANCELLED, label: 'Dibatalkan' },
];

function CustomStatusDropdown({ 
  value, 
  onChange, 
  disabled 
}: { 
  value: string; 
  onChange: (val: string) => void; 
  disabled: boolean 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = STATUS_OPTIONS.find(o => o.value === value) || STATUS_OPTIONS[0];

  useEffect(() => {
    const handleClick = () => setIsOpen(false);
    if (isOpen) {
      window.addEventListener('click', handleClick);
    }
    return () => window.removeEventListener('click', handleClick);
  }, [isOpen]);

  return (
    <div className="relative w-full" onClick={e => e.stopPropagation()}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-cream-surface border border-border-medium text-sm font-semibold text-coffee-dark hover:border-terracotta focus:outline-none transition-all disabled:opacity-50 shadow-sm"
      >
        <span>{selectedOption.label}</span>
        <ChevronDown size={16} className={`text-coffee-text/50 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && !disabled && (
        <div className="absolute right-0 z-10 w-[200px] mt-2 py-1.5 bg-white border border-border-subtle rounded-xl shadow-card overflow-hidden origin-top-right animate-in fade-in zoom-in-95 duration-100">
          {STATUS_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-terracotta/10 hover:text-terracotta transition-colors ${
                option.value === value ? 'text-terracotta bg-terracotta/5' : 'text-coffee-text/80'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FarmerOrdersPage() {
  const [farmer, setFarmer] = useState<Farmer | null>(null);
  const [orders, setOrders] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const userRes = await usersApi.getMe();
      if (!userRes.success || !userRes.data?.farmer) {
        setLoading(false);
        return;
      }

      setFarmer(userRes.data.farmer);

      const ordersRes = await transactionsApi.getAll({ limit: 100 });
      if (ordersRes.success && ordersRes.data) {
        setOrders(ordersRes.data);
      }
      
      setLoading(false);
    }

    loadData();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await transactionsApi.updateStatus(orderId, newStatus);
      if (res.success && res.data) {
        toast.success(`Status pesanan diperbarui menjadi ${newStatus}`);
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus as TransactionStatus } : o));
      } else {
        toast.error(res.message || 'Gagal memperbarui status');
      }
    } catch (err) {
      toast.error('Terjadi kesalahan sistem');
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusIcon = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.PENDING: return <Clock size={16} className="text-gold" />;
      case TransactionStatus.CONFIRMED: return <CheckCircle2 size={16} className="text-blue-500" />;
      case TransactionStatus.SHIPPED: return <Truck size={16} className="text-terracotta" />;
      case TransactionStatus.COMPLETED: return <CheckCircle size={16} className="text-green-600" />;
      case TransactionStatus.CANCELLED: return <XCircle size={16} className="text-red-500" />;
      default: return <Package size={16} />;
    }
  };

  const getStatusColor = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.PENDING: return 'bg-gold/10 text-gold border-gold/20';
      case TransactionStatus.CONFIRMED: return 'bg-blue-50 text-blue-600 border-blue-200';
      case TransactionStatus.SHIPPED: return 'bg-terracotta/10 text-terracotta border-terracotta/20';
      case TransactionStatus.COMPLETED: return 'bg-green-50 text-green-700 border-green-200';
      case TransactionStatus.CANCELLED: return 'bg-red-50 text-red-600 border-red-200';
      default: return 'bg-gray-100 text-gray-600';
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
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Akses Ditolak</h1>
        <p className="text-sm text-coffee-text/60 mb-4">Anda harus login sebagai petani untuk melihat pesanan.</p>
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
          href="/farmer/dashboard"
          className="inline-flex items-center gap-1 text-sm text-coffee-text/50 hover:text-terracotta transition-colors"
        >
          <ArrowLeft size={16} />
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="mb-8">
        <p className="text-xs font-medium text-terracotta tracking-widest uppercase mb-1">
          Manajemen Pesanan
        </p>
        <h1 className="font-serif text-3xl font-bold text-coffee-dark mb-2">
          Pesanan Masuk
        </h1>
        <p className="text-sm text-coffee-text/60">
          Kelola pesanan dari pembeli, perbarui status pengiriman, dan lacak pendapatan Anda.
        </p>
      </div>

      <div className="bg-cream-surface rounded-2xl border border-border-subtle p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6 text-coffee-dark">
          <Package size={20} className="text-terracotta" />
          <h2 className="font-serif text-xl font-bold">Daftar Pesanan ({orders.length})</h2>
        </div>

        <div className="space-y-4">
          {orders.length > 0 ? (
            orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col lg:flex-row lg:items-center justify-between p-5 rounded-xl bg-cream-base border border-border-subtle hover:shadow-card transition-all gap-6"
              >
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Product & Buyer Info */}
                  <div>
                    <h3 className="font-serif text-lg font-bold text-coffee-dark mb-1">
                      {order.product?.name || 'Produk tidak diketahui'}
                    </h3>
                    <p className="text-sm text-coffee-text/70 mb-2">
                      Pemesan: <span className="font-medium text-coffee-dark">{order.buyer?.name || 'Pembeli'}</span>
                    </p>
                    <div className="flex items-center gap-2">
                      <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                      <span className="text-xs text-coffee-text/40">
                        {new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="flex flex-col md:items-end justify-center">
                    <p className="text-sm text-coffee-text/70 mb-1">
                      <span className="font-medium text-coffee-dark">Kuantitas:</span> {order.quantity} {order.product?.unit || 'kg'}
                    </p>
                    <p className="text-sm text-coffee-text/70">
                      <span className="font-medium text-coffee-dark">Total:</span>{' '}
                      <span className="font-bold text-terracotta text-lg">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(order.totalPrice))}
                      </span>
                    </p>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 lg:pt-0 border-t border-border-subtle lg:border-t-0 lg:pl-6 lg:border-l">
                  <div className="flex flex-col w-full lg:w-48 gap-1">
                    <label className="text-xs font-medium text-coffee-text/60">Ubah Status:</label>
                    <CustomStatusDropdown
                      value={order.status}
                      onChange={(newVal) => handleStatusChange(order.id, newVal)}
                      disabled={updatingId === order.id}
                    />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-cream-base rounded-xl border border-dashed border-border-medium">
              <span className="text-4xl mb-4 block">📦</span>
              <h3 className="font-serif text-lg font-bold text-coffee-dark mb-1">Belum ada pesanan</h3>
              <p className="text-sm text-coffee-text/60">Saat ini belum ada pesanan masuk dari pembeli.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
