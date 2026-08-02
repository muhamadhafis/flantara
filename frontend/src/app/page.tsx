'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Sparkles, MapPin, Users, ShieldCheck, Globe, Leaf, Award } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { FarmerCard } from '@/components/farmer/FarmerCard';
import { MatchScore } from '@/components/ai/MatchScore';
import { FlavorTag } from '@/components/product/FlavorTag';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { TrustFrameworkSection } from '@/components/brand/TrustFrameworkSection';
import { HeroSlider } from '@/components/brand/HeroSlider';
import { CuratedSpotlightsCarousel } from '@/components/brand/CuratedSpotlightsCarousel';
import { mockProducts, mockFarmers, mockSpotlights } from '@/lib/mock/data';
import { TrustTier } from '@/types';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' as const },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function HomePage() {
  const featuredProducts = mockProducts.filter((p) => p.isTrending).slice(0, 4);
  const featuredFarmers = mockFarmers.slice(0, 3);

  return (
    <div>
      {/* ── HERO SECTION ─────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/40 via-white to-white py-8 lg:py-16">
        {/* Soft subtle ambient background glow */}
        <div
          className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-gold/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/2 -right-32 w-[25rem] h-[25rem] bg-terracotta/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Editorial Copy & Search (7 Cols) */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-coffee-dark leading-[1.12] mb-4 text-balance">
                Bring the soul of <span className="italic font-normal text-terracotta">Nusantara</span>{' '}to the world&apos;s finest kitchens.
              </h1>

              <p className="text-sm md:text-lg text-coffee-text/80 leading-relaxed mb-6 max-w-xl font-normal">
                Direct farm-to-table sourcing connecting global chefs, boutique hoteliers, and luxury bars with certified Indonesian cacao, vanilla, and micro-lot coffee.
              </p>

              {/* Action Buttons — mobile first */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Link
                  href="/matcher"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover transition-all shadow-md hover:shadow-lg"
                >
                  <Sparkles size={16} />
                  Find Your Ingredient
                </Link>
                <Link
                  href="/farmers"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border-2 border-coffee-dark/20 bg-white text-coffee-dark font-semibold text-sm hover:border-terracotta hover:text-terracotta transition-colors shadow-sm"
                >
                  Meet Farmers
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Luxury Search Bar — hidden on mobile, shown on sm+ */}
              <div className="relative max-w-xl hidden sm:block">
                <div className="relative flex items-center shadow-lg rounded-2xl bg-white border-2 border-coffee-dark/15 focus-within:border-terracotta transition-all">
                  <Search
                    size={20}
                    className="absolute left-4 text-terracotta"
                  />
                  <input
                    type="text"
                    placeholder="Describe the flavor or dish you're creating..."
                    className="w-full pl-12 pr-36 py-4 rounded-2xl bg-transparent text-coffee-dark placeholder:text-coffee-text/45 focus:outline-none text-sm font-medium"
                    aria-label="Search for ingredients by flavor description"
                  />
                  <Link
                    href="/matcher"
                    className="absolute right-2 px-5 py-2.5 rounded-xl bg-cta-primary text-cream-base text-xs font-bold uppercase tracking-wider hover:bg-cta-primary-hover transition-colors shadow-sm inline-flex items-center gap-1.5"
                  >
                    <Sparkles size={14} />
                    AI Match
                  </Link>
                </div>

                {/* Quick flavor chips */}
                <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-coffee-text/60">
                  <span className="font-medium text-coffee-text/40">Try:</span>
                  <Link href="/matcher" className="px-2.5 py-1 rounded-full bg-cream-surface border border-border-subtle hover:border-terracotta hover:text-terracotta transition-colors">
                    🍫 Sulawesi Cacao (94%)
                  </Link>
                  <Link href="/matcher" className="px-2.5 py-1 rounded-full bg-cream-surface border border-border-subtle hover:border-terracotta hover:text-terracotta transition-colors">
                    🌿 Vanilla Pods
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Hero Slider (shown on all screens, stacked on mobile) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="lg:col-span-5 relative flex items-center w-full"
            >
              <HeroSlider />
            </motion.div>
          </div>

          {/* B2B Proof Banner directly below Hero */}
          <div className="mt-10 pt-6 border-t border-coffee-dark/10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[
              { icon: Leaf, label: '100% Traceable', desc: 'Single-origin farms' },
              { icon: ShieldCheck, label: 'Verified Farmers', desc: 'Platform audited' },
              { icon: Globe, label: 'Export Ready', desc: 'EU & US compliance' },
              { icon: Award, label: 'AI Matching', desc: 'Sensory analytics' },
            ].map((proof) => (
              <div key={proof.label} className="flex items-center gap-2.5 p-2">
                <div className="w-8 h-8 rounded-xl bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <proof.icon size={16} className="text-terracotta" />
                </div>
                <div>
                  <p className="text-xs font-bold text-coffee-dark leading-tight">{proof.label}</p>
                  <p className="text-[10px] text-coffee-text/60 mt-0.5">{proof.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BotanicalDivider />

      {/* ── FEATURED INGREDIENTS ──────────────────────────────── */}
      <section className="editorial-container py-12 md:py-20">
        <motion.div {...fadeInUp} viewport={{ once: true }} whileInView="animate" initial="initial">
          <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-2">
            Featured Ingredients
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-3">
            From the archipelago, for your kitchen.
          </h2>
          <p className="text-base text-coffee-text/70 max-w-2xl mb-10">
            Hand-selected premium commodities from verified Indonesian farmers.
            Each ingredient carries the story of its origin.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featuredProducts.map((product) => (
            <motion.div key={product.id} variants={fadeInUp}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:text-cta-primary transition-colors"
          >
            Explore All Ingredients
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <BotanicalDivider variant="short" />

      {/* ── AI MATCHER SECTION ────────────────────────────────── */}
      <section className="bg-coffee-dark text-cream-base py-14 md:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: Description */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cream-base/20 mb-5 bg-white/10">
                <Sparkles size={14} className="text-gold" />
                <span className="text-xs font-semibold text-cream-base tracking-wider uppercase">AI-Powered Sourcing</span>
              </div>

              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                <span className="text-white">Your recipe.</span>{' '}
                <span className="text-gold">Matched to its origin.</span>
              </h2>

              <p className="text-sm md:text-lg text-cream-base/80 leading-relaxed mb-7 max-w-lg">
                Describe your dish, menu, or flavor vision. Our AI analyzes sensory
                profiles from across Indonesia&apos;s spice islands to find the perfect
                single-origin match.
              </p>

              <Link
                href="/matcher"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gold text-coffee-dark font-bold text-sm hover:bg-gold/90 transition-all shadow-lg"
              >
                <Sparkles size={18} />
                Try AI Matcher
              </Link>
            </motion.div>

            {/* Right: Matcher Preview Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl p-5 md:p-8 shadow-2xl border border-gold/30 text-coffee-dark"
            >
              {/* Input Preview */}
              <div className="mb-5">
                <p className="text-xs text-coffee-text/60 mb-2 uppercase tracking-wider font-bold">Your Recipe Input</p>
                <div className="bg-cream-surface rounded-xl p-4 border border-border-subtle">
                  <p className="text-sm text-coffee-dark italic font-serif leading-relaxed">
                    &ldquo;Dark chocolate mousse with smoky spice notes and subtle tropical acidity&rdquo;
                  </p>
                </div>
              </div>

              {/* Result Preview */}
              <p className="text-xs text-coffee-text/60 mb-3 uppercase tracking-wider font-bold">
                3 ingredients matched
              </p>

              <div className="bg-cream-surface rounded-xl p-4 border border-border-subtle shadow-sm">
                <div className="flex items-start gap-3">
                  <MatchScore score={94} size="md" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm md:text-base font-bold text-coffee-dark mb-1 leading-snug">
                      Sulawesi Single-Origin Cacao
                    </h4>
                    <div className="flex items-center gap-1 mb-2">
                      <MapPin size={11} className="text-terracotta flex-shrink-0" />
                      <span className="text-xs text-coffee-text/70 font-medium truncate">Sulawesi, Indonesia</span>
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
                <Link
                  href="/matcher"
                  className="text-xs font-bold text-terracotta hover:text-cta-primary transition-colors inline-flex items-center gap-1"
                >
                  Explore All Matches
                  <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CURATED SPOTLIGHTS CAROUSEL ───────────────────────── */}
      <CuratedSpotlightsCarousel />

      <BotanicalDivider />

      {/* ── MEET THE FARMER ───────────────────────────────────── */}
      <section className="editorial-container py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-2">
            The People Behind The Harvest
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-3">
            Meet the hands behind the harvest.
          </h2>
          <p className="text-base text-coffee-text/70 max-w-2xl mb-10">
            Every ingredient tells a story. These are the farmers whose dedication,
            heritage, and craft bring Indonesia&apos;s finest to the world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredFarmers.map((farmer, i) => (
            <motion.div
              key={farmer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <FarmerCard farmer={farmer} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/farmers"
            className="inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:text-cta-primary transition-colors"
          >
            Discover All Farmers
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── INTERACTIVE TRUST FRAMEWORK SECTION ────────────────── */}
      <TrustFrameworkSection />

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section className="editorial-container py-16 md:py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-4">
            A digital bridge between Nusantara&apos;s farms and the world&apos;s best kitchens.
          </h2>
          <p className="text-base text-coffee-text/70 mb-8">
            Whether you&apos;re a chef seeking the perfect ingredient or a farmer
            ready to share your harvest with the world — Flantara connects you.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover transition-colors shadow-md"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-coffee-dark/20 bg-white text-coffee-dark font-semibold text-sm hover:border-terracotta hover:text-terracotta transition-colors shadow-sm"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
