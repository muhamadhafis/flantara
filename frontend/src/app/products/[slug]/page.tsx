'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, ArrowLeft, MessageCircle, Lock, Package, Star, Eye, TrendingUp, CheckCircle, Circle, Sparkles } from 'lucide-react';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { FlavorTag } from '@/components/product/FlavorTag';
import { AvailabilityBadge } from '@/components/product/AvailabilityBadge';
import { SensoryProfile } from '@/components/product/SensoryProfile';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { mockProducts, getFarmerTrustTier, productFlavorNotes, sensoryProfiles, mockExportReadiness } from '@/lib/mock/data';
import { cn } from '@/lib/utils';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = mockProducts.find((p) => p.slug === slug || p.id === slug);

  if (!product) {
    return (
      <div className="editorial-container py-20 text-center">
        <span className="text-4xl mb-4 block">🔍</span>
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Product not found</h1>
        <p className="text-sm text-coffee-text/60 mb-4">The ingredient you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/explore" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">
          ← Back to Explore
        </Link>
      </div>
    );
  }

  const trustTier = getFarmerTrustTier(product.farmer);
  const flavorNotes = productFlavorNotes[product.id] || [];
  const sensory = sensoryProfiles[product.slug?.replace(/-/g, '-') || ''] || sensoryProfiles['sulawesi-cacao'];
  const price = typeof product.price === 'string' ? parseFloat(product.price) : product.price;

  return (
    <div>
      {/* Back Link */}
      <div className="editorial-container pt-6">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1 text-sm text-coffee-text/50 hover:text-terracotta transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Explore
        </Link>
      </div>

      {/* ── HERO SECTION ─────────────────────────────────────── */}
      <section className="editorial-container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-coffee-dark/5 shadow-card">
              {product.images[0] ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-coffee-dark/10 to-coffee-dark/5">
                  <span className="text-6xl">{product.category.icon || '🌿'}</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Trust Badge */}
            <div className="mb-3">
              <TrustBadge tier={trustTier} />
            </div>

            {/* Origin */}
            <div className="flex items-center gap-1 mb-2">
              <MapPin size={14} className="text-terracotta" />
              <span className="text-sm font-medium text-terracotta">{product.farmer.location}</span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark leading-tight mb-3">
              {product.name}
            </h1>

            {/* Farmer */}
            <p className="text-sm text-coffee-text/60 mb-4">
              by{' '}
              <Link
                href={`/farmers/${product.farmer.id}`}
                className="font-medium text-terracotta hover:text-cta-primary transition-colors"
              >
                {product.farmer.user.name} — {product.farmer.farmName}
              </Link>
            </p>

            {/* Description */}
            <p className="text-base text-coffee-text/70 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Flavor Notes */}
            {flavorNotes.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-medium text-coffee-text/40 uppercase tracking-wider mb-2">
                  Sensory Notes
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {flavorNotes.map((note) => (
                    <FlavorTag key={note} label={note} size="md" />
                  ))}
                </div>
              </div>
            )}

            {/* Availability */}
            <div className="mb-6">
              <AvailabilityBadge
                status={product.status}
                harvestDate={product.harvestDate}
                isLimited={product.stock < 20}
              />
            </div>

            {/* Price */}
            <div className="mb-6 p-4 bg-cream-surface rounded-xl border border-border-subtle">
              <p className="text-xs text-coffee-text/40 uppercase tracking-wider mb-1">Starting from</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-coffee-dark">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)}
                </span>
                <span className="text-sm text-coffee-text/50">/ {product.unit}</span>
              </div>
              {product.status === 'PRE_ORDER' && (
                <p className="text-xs text-gold mt-1">Pre-order pricing. Final price confirmed at harvest.</p>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mb-6 text-xs text-coffee-text/50">
              {product._count?.views && (
                <span className="flex items-center gap-1">
                  <Eye size={14} /> {product._count.views} views
                </span>
              )}
              {product._count?.reviews && (
                <span className="flex items-center gap-1">
                  <Star size={14} className="text-gold" /> {product._count.reviews} reviews
                </span>
              )}
              {product.isTrending && (
                <span className="flex items-center gap-1 text-terracotta">
                  <TrendingUp size={14} /> Trending
                </span>
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cta-primary text-cream-base font-medium text-sm hover:bg-cta-primary-hover transition-colors">
                <MessageCircle size={16} />
                Contact Farmer
              </button>
              {product.status === 'PRE_ORDER' && (
                <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gold text-coffee-dark font-medium text-sm hover:bg-gold/90 transition-colors">
                  <Lock size={16} />
                  Lock Pre-Order
                </button>
              )}
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border-medium text-coffee-dark font-medium text-sm hover:border-terracotta hover:text-terracotta transition-colors">
                <Package size={16} />
                Request Sample
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <BotanicalDivider />

      {/* ── SENSORY PROFILE ──────────────────────────────────── */}
      <section className="editorial-container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-2">
              Sensory Profile
            </h2>
            <p className="text-sm text-coffee-text/60 mb-6">
              Flavor wheel analysis based on cupping data and verified tasting notes.
            </p>
            <SensoryProfile profile={sensory} size={280} />
          </div>

          {/* Origin Info */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-2">
              Origin
            </h2>
            <p className="text-sm text-coffee-text/60 mb-6">
              Provenance and cultivation details.
            </p>
            <div className="space-y-4">
              {[
                { label: 'Location', value: product.farmer.location },
                { label: 'Farm', value: product.farmer.farmName },
                { label: 'Commodity', value: product.category.name },
                { label: 'Harvest Period', value: product.harvestDate ? new Date(product.harvestDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Year-round' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 py-3 border-b border-border-subtle last:border-0">
                  <span className="text-xs font-medium text-coffee-text/40 uppercase tracking-wider w-32 flex-shrink-0">
                    {item.label}
                  </span>
                  <span className="text-sm text-coffee-text">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BotanicalDivider variant="short" />

      {/* ── FARMER STORY ─────────────────────────────────────── */}
      <section className="editorial-container py-12">
        <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-2">
          The Farmer&apos;s Story
        </h2>
        <div className="flex items-center gap-2 mb-6">
          <Sparkles size={14} className="text-gold" />
          <span className="text-xs text-coffee-text/40">AI-generated from verified farmer data</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/20">
            Zero Hallucination Guarantee
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <blockquote className="font-serif text-lg text-coffee-text leading-relaxed italic border-l-2 border-terracotta/30 pl-6">
              {product.farmer.bio}
            </blockquote>
          </div>
          <div className="bg-cream-surface rounded-xl border border-border-subtle p-5">
            <Link
              href={`/farmers/${product.farmer.id}`}
              className="group flex items-center gap-3 mb-4"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden bg-coffee-dark/10">
                {product.farmer.user.avatar ? (
                  <Image
                    src={product.farmer.user.avatar}
                    alt={product.farmer.user.name}
                    width={48}
                    height={48}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-lg">👨‍🌾</div>
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-coffee-dark group-hover:text-terracotta transition-colors">
                  {product.farmer.user.name}
                </p>
                <p className="text-xs text-coffee-text/50">{product.farmer.farmName}</p>
              </div>
            </Link>
            <TrustBadge tier={trustTier} />
            <div className="mt-4 flex items-center gap-1">
              <Star size={14} className="text-gold fill-gold" />
              <span className="text-sm font-medium text-coffee-text">{product.farmer.rating}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── DEMAND INDICATOR ─────────────────────────────────── */}
      {product.isTrending && (
        <section className="editorial-container py-8">
          <div className="bg-terracotta/5 border border-terracotta/15 rounded-xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
              <TrendingUp size={20} className="text-terracotta" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-coffee-dark">High Demand</h3>
              <p className="text-xs text-coffee-text/60">
                This ingredient is trending among global buyers. Secure your order early to guarantee availability.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ── EXPORT READINESS ─────────────────────────────────── */}
      <section className="editorial-container py-12">
        <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-2">
          Export Readiness
        </h2>
        <p className="text-sm text-coffee-text/60 mb-6">
          Indonesia → {mockExportReadiness.destinationCountry}
        </p>

        <div className="bg-cream-surface rounded-xl border border-border-subtle p-6 max-w-xl">
          {/* Progress */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold text-coffee-dark">{mockExportReadiness.percentage}%</span>
            <span className="text-xs text-coffee-text/50">
              {mockExportReadiness.completedCount} of {mockExportReadiness.totalCount} requirements
            </span>
          </div>
          <div className="h-2 rounded-full bg-coffee-text/5 overflow-hidden mb-6">
            <motion.div
              className="h-full rounded-full bg-terracotta"
              initial={{ width: 0 }}
              animate={{ width: `${mockExportReadiness.percentage}%` }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </div>

          {/* Checklist */}
          <div className="space-y-3">
            {mockExportReadiness.requirements.map((req) => (
              <div
                key={req.id}
                className="flex items-start gap-3"
              >
                {req.completed ? (
                  <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                ) : (
                  <Circle size={18} className="text-coffee-text/20 mt-0.5 flex-shrink-0" />
                )}
                <div>
                  <p className={cn(
                    'text-sm font-medium',
                    req.completed ? 'text-coffee-text' : 'text-coffee-text/50'
                  )}>
                    {req.label}
                  </p>
                  <p className="text-xs text-coffee-text/40">{req.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
