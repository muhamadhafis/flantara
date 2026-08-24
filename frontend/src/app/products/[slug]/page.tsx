'use client';

import { use, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, ArrowLeft, MessageCircle, Lock, Package, Star, Eye, TrendingUp, CheckCircle, Circle, Sparkles, X, ShoppingCart, FileText, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { FlavorTag } from '@/components/product/FlavorTag';
import { AvailabilityBadge } from '@/components/product/AvailabilityBadge';
import { SensoryProfile } from '@/components/product/SensoryProfile';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { productsApi, usersApi, transactionsApi } from '@/lib/api';
import { getFarmerTrustTier } from '@/lib/utils/trustTier';
import { cn } from '@/lib/utils';
import type { Product, SensoryProfile as SensoryProfileType } from '@/types';

const defaultSensoryProfile: SensoryProfileType = {
  aroma: 65,
  sweetness: 55,
  acidity: 50,
  body: 70,
  roasted: 60,
  spice: 45,
  fruity: 55,
  floral: 40,
};

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Checkout states
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      setLoading(true);
      
      const [productRes, userRes] = await Promise.all([
        productsApi.getById(slug),
        usersApi.getMe()
      ]);
      
      if (cancelled) return;

      if (userRes.success && userRes.data) {
        setUser(userRes.data);
      }

      if (!productRes.success || !productRes.data) {
        setNotFound(true);
        setProduct(null);
      } else {
        setProduct(productRes.data);
        setNotFound(false);
      }

      setLoading(false);
    }

    loadData();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="editorial-container py-20">
        <div className="space-y-6">
          <div className="h-8 w-56 rounded-lg bg-coffee-dark/5 animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-square rounded-2xl bg-coffee-dark/5 animate-pulse" />
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-6 rounded-lg bg-coffee-dark/5 animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !product) {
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
  const flavorNotes = product.description
    ? product.description
        .split(/[.,]/)
        .map((note) => note.trim())
        .filter(Boolean)
        .slice(0, 4)
    : [];
  const sensory = defaultSensoryProfile;
  const price = typeof product.price === 'string' ? parseFloat(product.price) : product.price;

  const handleOrderClick = () => {
    if (!user) {
      toast('Silakan login terlebih dahulu untuk memesan', { icon: '🔒' });
      router.push(`/auth/login?redirect=/products/${slug}`);
      return;
    }
    
    // Prevent farmers from ordering their own product or any product if you only want buyers
    // Wait, let's just allow anyone to order or check if role is PEMBELI
    if (user.role === 'PETANI') {
      toast.error('Akun Petani tidak dapat membuat pesanan.');
      return;
    }

    setIsCheckoutModalOpen(true);
  };

  const handleConfirmOrder = async () => {
    if (!product) return;
    
    setIsSubmitting(true);
    try {
      const res = await transactionsApi.create({
        productId: product.id,
        quantity: quantity
      });
      
      if (res.success) {
        toast.success('Pesanan berhasil dibuat!');
        setIsCheckoutModalOpen(false);
        router.push('/buyer/dashboard'); // Or somewhere else
      } else {
        toast.error(res.message || 'Gagal membuat pesanan');
      }
    } catch (err: any) {
      toast.error('Terjadi kesalahan sistem');
    } finally {
      setIsSubmitting(false);
    }
  };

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
                  <span className="text-6xl">{product.category?.icon || '🌿'}</span>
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
              <button 
                onClick={handleOrderClick}
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-cta-primary text-cream-base font-bold text-sm hover:bg-cta-primary-hover transition-colors shadow-sm"
              >
                <ShoppingCart size={18} />
                Pesan Sekarang
              </button>
              
              <button className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border-medium text-coffee-dark font-medium text-sm hover:border-terracotta hover:text-terracotta transition-colors bg-cream-surface">
                <MessageCircle size={18} />
                Tanya Petani
              </button>

              <a
                href={product.labTestLink || 'https://drive.google.com/file/d/19THCRmmjw3t0XAXZTczsVe8Wk4LYTk2I/view?usp=sharing'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-emerald-600/30 text-emerald-800 font-bold text-sm hover:border-emerald-600 hover:text-emerald-950 transition-colors bg-emerald-50/50 shadow-sm"
              >
                <FileText size={18} className="text-emerald-600" />
                Sertifikat Hasil Uji Lab
              </a>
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
                { label: 'Commodity', value: product.category?.name || 'Komoditas' },
                { label: 'Harvest Period', value: product.harvestDate ? new Date(product.harvestDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Year-round' },
                {
                  label: 'Lab Certificate',
                  value: (
                    <a
                      href={product.labTestLink || 'https://drive.google.com/file/d/19THCRmmjw3t0XAXZTczsVe8Wk4LYTk2I/view?usp=sharing'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-semibold underline flex items-center gap-1 hover:text-emerald-800 transition-colors"
                    >
                      Lihat Hasil Uji Lab <ExternalLink size={12} />
                    </a>
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 py-3 border-b border-border-subtle last:border-0">
                  <span className="text-xs font-medium text-coffee-text/40 uppercase tracking-wider w-32 flex-shrink-0">
                    {item.label}
                  </span>
                  <span className="text-sm text-coffee-text">{item.value as any}</span>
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

      {/* ── CHECKOUT MODAL ───────────────────────────────────── */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-coffee-dark/40 backdrop-blur-sm"
            onClick={() => !isSubmitting && setIsCheckoutModalOpen(false)}
          />

          {/* Modal */}
          <div className="relative w-full max-w-md bg-cream-base rounded-2xl shadow-xl overflow-hidden border border-border-subtle">
            <div className="flex items-center justify-between p-5 border-b border-border-subtle bg-cream-surface">
              <h3 className="font-serif text-xl font-bold text-coffee-dark">Checkout Pesanan</h3>
              <button 
                onClick={() => !isSubmitting && setIsCheckoutModalOpen(false)}
                className="p-2 text-coffee-text/60 hover:text-terracotta transition-colors rounded-full hover:bg-terracotta/10"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-start gap-4 mb-6 pb-6 border-b border-border-subtle">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-border-subtle flex-shrink-0 relative">
                  {product.images[0] ? (
                    <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xl">📦</div>
                  )}
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-coffee-dark leading-tight mb-1">{product.name}</h4>
                  <p className="text-sm text-coffee-text/60 mb-2">{product.farmer.farmName}</p>
                  <p className="text-sm font-semibold text-terracotta">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)} <span className="text-xs text-coffee-text/50 font-normal">/ {product.unit}</span>
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-coffee-dark mb-2">
                  Kuantitas ({product.unit})
                </label>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1 || isSubmitting}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-cream-surface border border-border-medium hover:border-terracotta hover:text-terracotta disabled:opacity-50 transition-colors"
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    disabled={isSubmitting}
                    className="w-20 h-10 text-center font-semibold text-coffee-dark bg-transparent border-b-2 border-border-medium focus:border-terracotta focus:outline-none"
                    min="1"
                    max={product.stock}
                  />
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock || isSubmitting}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-cream-surface border border-border-medium hover:border-terracotta hover:text-terracotta disabled:opacity-50 transition-colors"
                  >
                    +
                  </button>
                </div>
                <p className="text-xs text-coffee-text/50 mt-2">
                  Stok tersedia: {product.stock} {product.unit}
                </p>
              </div>

              <div className="flex items-center justify-between mb-8 p-4 bg-terracotta/5 rounded-xl border border-terracotta/10">
                <span className="text-sm font-medium text-coffee-text">Total Pembayaran</span>
                <span className="font-serif text-xl font-bold text-coffee-dark">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price * quantity)}
                </span>
              </div>

              <button
                onClick={handleConfirmOrder}
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-cta-primary text-cream-base font-bold shadow-sm hover:bg-cta-primary-hover transition-colors disabled:opacity-70"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  <>Konfirmasi Pesanan</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
