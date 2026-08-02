'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck, CreditCard, Lock } from 'lucide-react';
import { transactionsApi } from '@/lib/api';
import type { Transaction } from '@/types';

export default function CheckoutPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [shippingDest, setShippingDest] = useState('Singapore (Marina Bay Sands)');
  const [orderType, setOrderType] = useState<'sample' | 'preorder' | 'buynow'>('buynow');
  const [placed, setPlaced] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadTransaction() {
      setLoading(true);
      const response = await transactionsApi.getById(id);
      if (cancelled) return;

      if (!response.success || !response.data) {
        setNotFound(true);
      } else {
        setTransaction(response.data);
        setQuantity(response.data.quantity || 1);
      }

      setLoading(false);
    }

    loadTransaction();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    setTimeout(() => {
      setSubmitLoading(false);
      setPlaced(true);
    }, 800);
  };

  if (loading) {
    return (
      <div className="editorial-container py-20">
        <div className="space-y-4">
          <div className="h-8 w-56 rounded-lg bg-coffee-dark/5 animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="aspect-[3/4] rounded-2xl bg-coffee-dark/5 animate-pulse" />
            <div className="lg:col-span-2 space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-6 rounded-lg bg-coffee-dark/5 animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !transaction) {
    return (
      <div className="editorial-container py-20 text-center">
        <span className="text-4xl mb-4 block">🔍</span>
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Transaction not found</h1>
        <p className="text-sm text-coffee-text/60 mb-4">Unable to load your checkout details.</p>
        <Link href="/buyer/dashboard" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  const product = transaction.product;
  if (!product) {
    return (
      <div className="editorial-container py-20 text-center">
        <span className="text-4xl mb-4 block">⚠️</span>
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Product details unavailable</h1>
        <p className="text-sm text-coffee-text/60 mb-4">Please return to the dashboard and try again.</p>
        <Link href="/buyer/dashboard" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  const price = typeof product.price === 'string' ? parseFloat(product.price) : product.price;
  const itemTotal = price * quantity;
  const estShipping = 150000;
  const total = itemTotal + estShipping;

  return (
    <div className="editorial-container py-8 md:py-12">
      {/* Back Link */}
      <div className="mb-6">
        <Link
          href={`/products/${product.slug || product.id}`}
          className="inline-flex items-center gap-1 text-sm text-coffee-text/50 hover:text-terracotta transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Product Page
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <p className="text-xs font-medium text-terracotta tracking-widest uppercase mb-1">
            B2B Transaction Checkout
          </p>
          <h1 className="font-serif text-3xl font-bold text-coffee-dark mb-2">
            Lock Commodity Order
          </h1>
          <p className="text-sm text-coffee-text/60">
            Direct farmer-to-buyer agreement backed by Flantara Trust Protection.
          </p>
        </div>

        {placed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-cream-surface rounded-2xl border border-border-subtle p-8 md:p-12 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-2">
              Order Confirmed & Locked!
            </h2>
            <p className="text-sm text-coffee-text/70 max-w-md mx-auto mb-6">
              Your trade agreement for <span className="font-semibold text-coffee-dark">{product.name}</span> has been dispatched to {product.farmer.user.name}.
            </p>

            <div className="bg-cream-base rounded-xl border border-border-subtle p-4 max-w-sm mx-auto mb-8 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-coffee-text/50">Transaction ID:</span>
                <span className="font-mono font-bold text-coffee-dark">FLN-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-coffee-text/50">Estimated Shipping:</span>
                <span className="font-medium text-coffee-dark">5-7 Business Days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-coffee-text/50">Destination:</span>
                <span className="font-medium text-coffee-dark">{shippingDest}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/buyer/dashboard"
                className="px-6 py-2.5 rounded-xl bg-cta-primary text-cream-base font-semibold text-xs hover:bg-cta-primary-hover transition-colors"
              >
                Go to Buyer Dashboard
              </Link>
              <Link
                href="/explore"
                className="px-6 py-2.5 rounded-xl border border-border-medium text-coffee-dark font-semibold text-xs hover:border-terracotta transition-colors"
              >
                Continue Sourcing
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Column (2 cols) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Type Selection */}
              <div className="bg-cream-surface rounded-xl border border-border-subtle p-5">
                <label className="block text-xs font-medium text-coffee-text/60 uppercase tracking-wider mb-3">
                  Transaction Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'buynow', label: 'Buy Now', desc: 'In Stock Batch' },
                    { id: 'preorder', label: 'Lock Pre-Order', desc: 'Harvest Batch' },
                    { id: 'sample', label: 'Request Sample', desc: 'Cupping Pack' },
                  ].map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setOrderType(type.id as any)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        orderType === type.id
                          ? 'border-terracotta bg-terracotta/5 text-coffee-dark font-medium shadow-sm'
                          : 'border-border-subtle bg-cream-base text-coffee-text/60 hover:border-coffee-text/30'
                      }`}
                    >
                      <p className="text-xs font-semibold text-terracotta">{type.label}</p>
                      <p className="text-[10px] text-coffee-text/50 mt-0.5">{type.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Destination */}
              <form onSubmit={handlePlaceOrder} className="bg-cream-surface rounded-xl border border-border-subtle p-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Quantity ({product.unit})
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Shipping Destination Address
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingDest}
                    onChange={(e) => setShippingDest(e.target.value)}
                    placeholder="Restaurant or Hotel Delivery Address"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Custom Packaging / Logistics Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Vacuum-sealed 1kg bags, air-freight express to Changi."
                    className="w-full p-3.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover transition-colors flex items-center justify-center gap-2"
                  >
                    <Lock size={16} />
                    Confirm & Lock Trade Order (Rp {total.toLocaleString()})
                  </button>
                </div>
              </form>
            </div>

            {/* Order Summary Sidebar */}
            <div className="space-y-6">
              <div className="bg-cream-surface rounded-xl border border-border-subtle p-6">
                <h3 className="font-serif text-lg font-bold text-coffee-dark mb-4">Order Summary</h3>

                <div className="space-y-3 pb-4 border-b border-border-subtle text-xs">
                  <div className="flex justify-between">
                    <span className="text-coffee-text/70">{product.name}</span>
                    <span className="font-semibold text-coffee-dark">x {quantity} {product.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-coffee-text/70">Origin:</span>
                    <span className="font-medium text-coffee-dark">{product.farmer.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-coffee-text/70">Farmer:</span>
                    <span className="font-medium text-coffee-dark">{product.farmer.user.name}</span>
                  </div>
                </div>

                <div className="py-4 border-b border-border-subtle space-y-2 text-xs">
                  <div className="flex justify-between text-coffee-text/70">
                    <span>Subtotal</span>
                    <span>Rp {itemTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-coffee-text/70">
                    <span>Estimated Freight</span>
                    <span>Rp {estShipping.toLocaleString()}</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-baseline mb-6">
                  <span className="font-serif text-base font-bold text-coffee-dark">Total</span>
                  <span className="font-serif text-xl font-bold text-coffee-dark">Rp {total.toLocaleString()}</span>
                </div>

                <div className="p-3 rounded-lg bg-gold/10 border border-gold/20 flex items-start gap-2 text-[11px] text-coffee-text/70">
                  <ShieldCheck size={16} className="text-gold flex-shrink-0 mt-0.5" />
                  <span>Flantara Escrow Protection: Funds released only after delivery inspection.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
