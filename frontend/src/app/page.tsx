'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Sparkles,
  MapPin,
  ShieldCheck,
  Globe,
  Leaf,
  Award,
  TrendingUp,
  Users,
  Compass,
  CheckCircle2,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { FarmerCard } from '@/components/farmer/FarmerCard';
import { MatchScore } from '@/components/ai/MatchScore';
import { FlavorTag } from '@/components/product/FlavorTag';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { TrustFrameworkSection } from '@/components/brand/TrustFrameworkSection';
import { HeroSlider } from '@/components/brand/HeroSlider';
import { CuratedSpotlightsCarousel } from '@/components/brand/CuratedSpotlightsCarousel';
import { FAQSection } from '@/components/brand/FAQSection';
import { productsApi } from '@/lib/api';
import { TrustTier } from '@/types';
import type { Product, Farmer } from '@/types';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: 'easeOut' as const },
};

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [trendingFarmers, setTrendingFarmers] = useState<Farmer[]>([]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [productsRes, trendsRes, farmersRes] = await Promise.all([
        productsApi.getAll({ limit: 8, sortBy: 'createdAt', sortOrder: 'desc' }),
        productsApi.getTrends('week'),
        productsApi.getTrendingFarmers(3),
      ]);
      if (productsRes.success && productsRes.data) setFeaturedProducts(productsRes.data);
      if (trendsRes.success && trendsRes.data) setTrendingProducts(trendsRes.data);
      if (farmersRes.success && farmersRes.data) setTrendingFarmers(
        farmersRes.data
          .slice()
          .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
          .slice(0, 3)
      );
      setLoading(false);
    }
    load();
  }, []);

  const filteredTrendingProducts = trendingProducts.filter((product) => {
    if (activeCategoryFilter === 'all') return true;
    if (activeCategoryFilter === 'cacao') return product.category?.slug?.includes('kakao') || product.name.toLowerCase().includes('cacao');
    if (activeCategoryFilter === 'vanilla') return product.category?.slug?.includes('vanilla') || product.name.toLowerCase().includes('vanilla');
    if (activeCategoryFilter === 'coffee') return product.category?.slug?.includes('kopi') || product.name.toLowerCase().includes('coffee') || product.name.toLowerCase().includes('arabica');
    if (activeCategoryFilter === 'spices') return product.category?.slug?.includes('manis') || product.name.toLowerCase().includes('cinnamon') || product.name.toLowerCase().includes('spice');
    return true;
  });

  return (
    <div className="space-y-4">
      {/* ── HERO SLIDER BANNER SECTION ───────────────────────────── */}
      <section className="relative overflow-hidden bg-white sm:bg-gradient-to-b sm:from-amber-50/40 sm:via-white sm:to-white py-2 sm:py-4 lg:py-8">
        <div className="hidden sm:block absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-gold/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="hidden sm:block absolute top-1/2 -right-32 w-[25rem] h-[25rem] bg-terracotta/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

        <div className="editorial-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full"
          >
            <HeroSlider />
          </motion.div>
        </div>
      </section>

      {/* ── KEY IMPACT METRICS BAR (Hidden on mobile view per user request) ──── */}
      <section className="hidden sm:block editorial-container py-2 sm:py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-coffee-dark text-cream-base shadow-xl border border-gold/30">
          {[
            { icon: Leaf, title: '100% Traceable', desc: 'Direct farm-to-table origin' },
            { icon: ShieldCheck, title: 'Audited Farmers', desc: 'Verified identity & licenses' },
            { icon: Globe, title: 'Global Export Ready', desc: 'EU & US compliance standards' },
            { icon: Sparkles, title: '94.8% AI Match', desc: 'Sensory profile algorithm' },
          ].map((stat, idx) => (
            <div key={idx} className="flex items-center sm:items-start gap-3 p-2 rounded-xl bg-white/5 sm:bg-transparent border border-white/10 sm:border-none">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gold/15 text-gold flex items-center justify-center flex-shrink-0 border border-gold/30">
                <stat.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">{stat.title}</h4>
                <p className="text-[11px] text-cream-base/70 mt-0.5">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CURATED SPOTLIGHTS CAROUSEL ──────────────────────────── */}
      {featuredProducts.length > 0 && <CuratedSpotlightsCarousel products={featuredProducts} />}

      <BotanicalDivider variant="short" />

      {/* ── TRENDING PRODUCTS WITH CATEGORY FILTERS ───────────────── */}
      <section className="editorial-container py-8 sm:py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <motion.div {...fadeInUp}>
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-terracotta tracking-widest uppercase mb-1.5 sm:mb-2">
              <Flame size={14} className="text-terracotta" /> Market Demands
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-coffee-dark">
              Ingredients in Highest Demand
            </h2>
          </motion.div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: 'All Top Picks' },
              { id: 'cacao', label: '🍫 Cacao' },
              { id: 'vanilla', label: '🌿 Vanilla' },
              { id: 'coffee', label: '☕ Coffee' },
              { id: 'spices', label: '🪵 Spices' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap border ${
                  activeCategoryFilter === cat.id
                    ? 'bg-terracotta text-white border-terracotta shadow-md'
                    : 'bg-cream-surface text-coffee-text hover:bg-white border-border-subtle'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-72 rounded-3xl bg-coffee-dark/5 animate-pulse" />
            ))}
          </div>
        ) : filteredTrendingProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredTrendingProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} variant="compact" className="h-full" />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-coffee-dark/15 bg-white/80 p-8 sm:p-10 text-center text-xs sm:text-sm text-coffee-text/70">
            No items match this category filter right now.
          </div>
        )}

        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="rounded-3xl bg-terracotta/10 px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold text-coffee-dark flex items-center gap-2">
            <CheckCircle2 size={16} className="text-terracotta" /> Live demand signals updated weekly
          </div>
          <Link href="/explore" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-terracotta hover:text-cta-primary transition-colors">
            Explore All Ingredients <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <BotanicalDivider variant="short" />

      {/* ── TRENDING FARMERS SECTION ────────────────────────────── */}
      <section className="editorial-container py-8 sm:py-12 md:py-16">
        <motion.div {...fadeInUp} className="mb-6 sm:mb-8">
          <p className="text-[11px] sm:text-xs font-bold text-terracotta tracking-widest uppercase mb-1.5 sm:mb-2">Verified Producers</p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-coffee-dark mb-2 sm:mb-3">Meet the Artisanal Growers</h2>
          <p className="text-xs sm:text-base text-coffee-text/70 max-w-3xl">Direct trade relationships ensuring fair compensation and sustainable agriculture across Nusantara.</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-80 rounded-3xl bg-coffee-dark/5 animate-pulse" />
            ))}
          </div>
        ) : trendingFarmers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {trendingFarmers.map((farmer) => (
              <FarmerCard key={farmer.id} farmer={farmer} className="h-full min-h-[26rem] sm:min-h-[28rem]" />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-coffee-dark/10 bg-white/80 p-8 text-center text-xs sm:text-sm text-coffee-text/70">
            No trending farmers found yet.
          </div>
        )}

        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="rounded-3xl bg-terracotta/10 px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold text-coffee-dark">
            Verified Indonesian cooperatives & independent farmers
          </div>
          <Link href="/farmers" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-terracotta hover:text-cta-primary transition-colors">
            Meet All Farmers <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── AI SOURCING MATCHER SHOWCASE SECTION ────────────────── */}
      <section className="bg-coffee-dark text-cream-base py-10 sm:py-14 md:py-24 relative overflow-hidden">
        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-cream-base/20 mb-4 sm:mb-5 bg-white/10">
                <Sparkles size={14} className="text-gold" />
                <span className="text-[10px] sm:text-xs font-semibold text-cream-base tracking-wider uppercase">AI Sensory Sourcing</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight">
                <span className="text-white">Your recipe vision.</span>{' '}<span className="text-gold">Matched to single-origin terroir.</span>
              </h2>
              <p className="text-xs sm:text-base md:text-lg text-cream-base/80 leading-relaxed mb-6 sm:mb-7 max-w-lg">
                Describe your culinary dish, pastry menu, or roast profile. Our AI sensory engine matches flavor notes with verified Indonesian farms in seconds.
              </p>
              <Link href="/matcher" className="inline-flex items-center gap-2 px-5 py-3 sm:px-7 sm:py-4 rounded-xl bg-gold text-coffee-dark font-bold text-xs sm:text-sm hover:bg-gold/90 transition-all shadow-lg hover:scale-105">
                <Sparkles size={16} /> Launch AI Matcher Tool
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl border border-gold/30 text-coffee-dark">
              <div className="mb-5">
                <p className="text-xs text-coffee-text/60 mb-2 uppercase tracking-wider font-bold">Sample Sensory Input</p>
                <div className="bg-cream-surface rounded-xl p-4 border border-border-subtle">
                  <p className="text-sm text-coffee-dark italic font-serif leading-relaxed">&ldquo;Dark chocolate mousse with smoky spice notes and subtle tropical acidity&rdquo;</p>
                </div>
              </div>
              <p className="text-xs text-coffee-text/60 mb-3 uppercase tracking-wider font-bold">Top Matched Ingredient</p>
              <div className="bg-cream-surface rounded-xl p-4 border border-border-subtle shadow-sm">
                <div className="flex items-start gap-3">
                  <MatchScore score={94} size="md" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm md:text-base font-bold text-coffee-dark mb-1 leading-snug">Sulawesi Single-Origin Cacao</h4>
                    <div className="flex items-center gap-1 mb-2">
                      <MapPin size={11} className="text-terracotta flex-shrink-0" />
                      <span className="text-xs text-coffee-text/70 font-medium truncate">Highlands of South Sulawesi</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {['Deep Cocoa', 'Roasted', 'Caramel'].map((note) => (
                        <FlavorTag key={note} label={note} size="sm" />
                      ))}
                    </div>
                    <TrustBadge tier={TrustTier.VERIFIED} size="sm" />
                  </div>
                </div>
              </div>
              <div className="text-center mt-4">
                <Link href="/matcher" className="text-xs font-bold text-terracotta hover:text-cta-primary transition-colors inline-flex items-center gap-1">
                  Try Custom Flavor Search <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TRUST FRAMEWORK ───────────────────────────────────── */}
      <TrustFrameworkSection />

      {/* ── FAQ SECTION ─────────────────────────────────────────── */}
      <FAQSection />
    </div>
  );
}

