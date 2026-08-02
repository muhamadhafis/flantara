'use client';

import { use, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, ArrowLeft, Star, Package, Sparkles } from 'lucide-react';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { ProductCard } from '@/components/product/ProductCard';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { farmersApi, productsApi } from '@/lib/api';
import { getFarmerTrustTier } from '@/lib/utils/trustTier';
import type { Farmer, Product } from '@/types';

export default function FarmerProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [farmer, setFarmer] = useState<Farmer | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      const [farmerRes, productsRes] = await Promise.all([
        farmersApi.getById(slug),
        productsApi.getAll({ farmerId: slug, limit: 20 }),
      ]);
      if (!farmerRes.success || !farmerRes.data) { setNotFound(true); setLoading(false); return; }
      setFarmer(farmerRes.data);
      if (productsRes.success && productsRes.data) setProducts(productsRes.data);
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="editorial-container py-20">
        <div className="space-y-4">
          <div className="h-8 w-48 rounded-lg bg-coffee-dark/5 animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="aspect-[3/4] rounded-2xl bg-coffee-dark/5 animate-pulse" />
            <div className="lg:col-span-2 space-y-4">
              {[...Array(5)].map((_, i) => <div key={i} className="h-6 rounded-lg bg-coffee-dark/5 animate-pulse" />)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !farmer) {
    return (
      <div className="editorial-container py-20 text-center">
        <span className="text-4xl mb-4 block">🔍</span>
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Farmer not found</h1>
        <p className="text-sm text-coffee-text/60 mb-4">The farmer profile you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/farmers" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">← Back to Farmers</Link>
      </div>
    );
  }

  const trustTier = getFarmerTrustTier(farmer);

  return (
    <div>
      <div className="editorial-container pt-6">
        <Link href="/farmers" className="inline-flex items-center gap-1 text-sm text-coffee-text/50 hover:text-terracotta transition-colors">
          <ArrowLeft size={16} />Back to Farmers
        </Link>
      </div>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="editorial-container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-1">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-coffee-dark/5 shadow-card">
              {farmer.user.avatar ? (
                <Image src={farmer.user.avatar} alt={farmer.user.name} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 33vw" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-coffee-dark/10 to-coffee-dark/5">
                  <span className="text-6xl">👨‍🌾</span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="lg:col-span-2">
            <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-2">Meet the hands behind the harvest</p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark leading-tight mb-1">{farmer.user.name}</h1>
            <p className="text-base font-medium text-terracotta/80 mb-3">{farmer.farmName}</p>
            <div className="flex items-center gap-1 mb-4">
              <MapPin size={14} className="text-coffee-text/40" />
              <span className="text-sm text-coffee-text/60">{farmer.location}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <TrustBadge tier={trustTier} size="lg" />
              <div className="flex items-center gap-1">
                <Star size={16} className="text-gold fill-gold" />
                <span className="text-sm font-semibold text-coffee-text">{farmer.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Package size={14} className="text-coffee-text/40" />
                <span className="text-sm text-coffee-text/60">{farmer._count?.products ?? products.length} products</span>
              </div>
            </div>

            {farmer.bio && (
              <div className="mb-8">
                <h2 className="font-serif text-xl font-semibold text-coffee-dark mb-3">Origin Story</h2>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={14} className="text-gold" />
                  <span className="text-xs text-coffee-text/40">Verified farmer profile</span>
                </div>
                <blockquote className="font-serif text-lg text-coffee-text leading-relaxed italic border-l-2 border-terracotta/30 pl-6">{farmer.bio}</blockquote>
              </div>
            )}

            <div className="bg-cream-surface rounded-xl border border-border-subtle p-5">
              <h3 className="text-xs font-medium text-coffee-text/40 uppercase tracking-wider mb-3">Farm Information</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Farm Name', value: farmer.farmName },
                  { label: 'Location', value: farmer.location },
                  { label: 'Verified', value: farmer.isVerified ? 'Yes' : 'Pending' },
                  { label: 'License', value: farmer.licenseInfo || 'N/A' },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-xs text-coffee-text/40 mb-0.5">{item.label}</p>
                    <p className="text-sm font-medium text-coffee-text">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <BotanicalDivider />

      {/* ── PRODUCTS ─────────────────────────────────────────── */}
      <section className="editorial-container py-12">
        <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-2">Products by {farmer.user.name}</h2>
        <p className="text-sm text-coffee-text/60 mb-8">Browse single-origin ingredients cultivated at {farmer.farmName}.</p>
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.1 }}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <span className="text-3xl mb-3 block">🌱</span>
            <p className="text-sm text-coffee-text/60">No products listed yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}
