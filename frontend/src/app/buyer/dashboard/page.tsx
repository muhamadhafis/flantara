'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bookmark, ShoppingBag, Sparkles, CreditCard, ArrowRight, MapPin, ExternalLink, Globe2, BarChart3 } from 'lucide-react';
import { productsApi, transactionsApi, usersApi } from '@/lib/api';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product, Transaction, User } from '@/types';

import { CulinaryPlaylists } from '@/components/buyer/CulinaryPlaylists';

export default function BuyerDashboardPage() {
  const [savedIngredients, setSavedIngredients] = useState<Product[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      const userRes = await usersApi.getMe();
      if (!userRes.success || !userRes.data) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setUser(userRes.data);
      const [recommendRes, transactionsRes] = await Promise.all([
        productsApi.getRecommendations(4),
        transactionsApi.getAll({ limit: 5 }),
      ]);

      if (recommendRes.success && recommendRes.data) {
        setSavedIngredients(recommendRes.data.slice(0, 3));
      }
      if (transactionsRes.success && transactionsRes.data) {
        setTransactions(transactionsRes.data);
      }
      setLoading(false);
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="editorial-container py-20">
        <div className="space-y-4">
          <div className="h-8 w-48 rounded-lg bg-coffee-dark/5 animate-pulse" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-10">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 rounded-2xl bg-coffee-dark/5 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !user) {
    return (
      <div className="editorial-container py-20 text-center">
        <span className="text-4xl mb-4 block">🔒</span>
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Buyer dashboard unavailable</h1>
        <p className="text-sm text-coffee-text/60 mb-4">Please login to view your buyer dashboard.</p>
        <Link href="/auth/login" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">
          ← Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="editorial-container py-8 md:py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-terracotta tracking-widest uppercase mb-1">
            Buyer Account
          </p>
          <h1 className="font-serif text-3xl font-bold text-coffee-dark">
            Culinary Dashboard
          </h1>
          <p className="text-sm text-coffee-text/60">
            Welcome back, {user.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/matcher"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold/15 text-coffee-dark font-bold text-xs border border-gold/30 hover:bg-gold/20 transition-colors"
          >
            <Sparkles size={14} className="text-gold" />
            AI Matcher
          </Link>
          <Link
            href="/tools/radar"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cream-surface border border-border-medium text-coffee-dark font-medium text-xs hover:border-terracotta transition-colors"
          >
            <Globe2 size={13} className="text-terracotta" />
            Radar Tren
          </Link>
          <Link
            href="/tools/benchmark"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cream-surface border border-border-medium text-coffee-dark font-medium text-xs hover:border-terracotta transition-colors"
          >
            <BarChart3 size={13} className="text-terracotta" />
            Benchmark
          </Link>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cta-primary text-cream-base font-bold text-xs hover:bg-cta-primary-hover transition-colors shadow-sm"
          >
            Explore Marketplace
          </Link>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-10">
        {[
          { label: 'Saved Ingredients', value: '12', icon: Bookmark, href: '#saved' },
          { label: 'Active Orders', value: '2', icon: ShoppingBag, href: '#transactions' },
          { label: 'AI Recipes Matched', value: '8', icon: Sparkles, href: '/matcher' },
          { label: 'Subscription Tier', value: 'Boutique Pro', icon: CreditCard, href: '#' },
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
            <p className="font-serif text-xl md:text-2xl font-bold text-coffee-dark truncate">{stat.value}</p>
          </motion.a>
        ))}
      </div>

      {/* Spotify-Style Culinary Playlists Section */}
      <CulinaryPlaylists />

      {/* Recommended Ingredients */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-coffee-dark">Recommended Ingredients</h2>
            <p className="text-xs text-coffee-text/60">Curated based on your culinary purchasing history</p>
          </div>
          <Link href="/explore" className="text-xs font-medium text-terracotta hover:underline flex items-center gap-1">
            View All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedIngredients.length > 0 ? (
            savedIngredients.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-12 rounded-2xl bg-cream-surface border border-border-subtle">
              <p className="text-sm text-coffee-text/60">No recommendations available yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Saved & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Saved Komoditas & Products */}
        <div id="saved" className="bg-cream-surface rounded-2xl border border-border-subtle p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-lg font-bold text-coffee-dark flex items-center gap-2">
              <Bookmark size={18} className="text-terracotta" />
              Saved Ingredients & Komoditas
            </h2>
            <span className="text-xs text-coffee-text/40">{savedIngredients.length} saved</span>
          </div>

          <div className="space-y-4">
            {savedIngredients.length > 0 ? (
              savedIngredients.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-cream-base border border-border-subtle"
                >
                  <div>
                    <h3 className="font-serif text-sm font-semibold text-coffee-dark">{item.name}</h3>
                    <div className="flex items-center gap-1 text-[11px] text-coffee-text/50">
                      <MapPin size={10} />
                      <span>{item.farmer.location} • by {item.farmer.user.name}</span>
                    </div>
                  </div>
                  <Link
                    href={`/products/${item.slug || item.id}`}
                    className="px-3 py-1.5 rounded-lg bg-terracotta/10 text-terracotta text-xs font-medium hover:bg-terracotta/20 transition-colors"
                  >
                    View
                  </Link>
                </div>
              ))
            ) : (
              <div className="text-center py-12 rounded-2xl bg-cream-surface border border-border-subtle">
                <p className="text-sm text-coffee-text/60">No saved ingredients yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Transactions */}
        <div id="transactions" className="bg-cream-surface rounded-2xl border border-border-subtle p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-lg font-bold text-coffee-dark flex items-center gap-2">
              <ShoppingBag size={18} className="text-terracotta" />
              Recent Transactions & Orders
            </h2>
            <span className="text-xs text-coffee-text/40">{transactions.length} orders</span>
          </div>

          <div className="space-y-4">
            {transactions.length > 0 ? (
              transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="p-3 rounded-xl bg-cream-base border border-border-subtle flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-coffee-dark">{tx.id}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/15 text-gold border border-gold/30 font-medium uppercase">
                        {tx.status}
                      </span>
                    </div>
                    <p className="text-xs text-coffee-text/70">
                      {tx.product?.name || 'Unknown product'} • {tx.quantity} kg
                    </p>
                    <p className="text-[10px] text-coffee-text/40">
                      Ordered on {new Date(tx.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-coffee-dark">
                      Rp {Number(tx.totalPrice).toLocaleString()}
                    </p>
                    <Link
                      href={`/checkout/${tx.id}`}
                      className="text-[11px] text-terracotta hover:underline inline-flex items-center gap-0.5 mt-1"
                    >
                      Details <ExternalLink size={10} />
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 rounded-2xl bg-cream-surface border border-border-subtle">
                <p className="text-sm text-coffee-text/60">No recent transactions yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
