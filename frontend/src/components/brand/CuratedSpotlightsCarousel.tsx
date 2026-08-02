'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Users, ArrowRight, Compass } from 'lucide-react';
import { mockSpotlights } from '@/lib/mock/data';

export function CuratedSpotlightsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;

    setScrollProgress(progress);
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < maxScroll - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 380;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="editorial-container py-16 md:py-24">
      {/* Section Header with Title & Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-bold text-terracotta tracking-widest uppercase mb-2">
            Curated Collections
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-coffee-dark">
            Curated from the islands.
          </h2>
        </motion.div>

        {/* Right Controls: Arrow Buttons & View All */}
        <div className="flex items-center gap-4">
          <Link
            href="/spotlights"
            className="text-xs font-bold text-terracotta hover:text-cta-primary transition-colors flex items-center gap-1 mr-2"
          >
            Explore All
            <ArrowRight size={14} />
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-10 h-10 rounded-full border border-coffee-dark/15 flex items-center justify-center transition-all ${
                canScrollLeft
                  ? 'bg-white text-coffee-dark hover:bg-terracotta hover:text-white hover:border-terracotta shadow-sm'
                  : 'bg-cream-surface text-coffee-text/30 cursor-not-allowed border-border-subtle'
              }`}
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-10 h-10 rounded-full border border-coffee-dark/15 flex items-center justify-center transition-all ${
                canScrollRight
                  ? 'bg-white text-coffee-dark hover:bg-terracotta hover:text-white hover:border-terracotta shadow-sm'
                  : 'bg-cream-surface text-coffee-text/30 cursor-not-allowed border-border-subtle'
              }`}
              aria-label="Scroll right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel Container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-6 -mx-6 px-6 snap-x snap-mandatory scrollbar-none scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {mockSpotlights.map((spotlight, i) => (
          <motion.div
            key={spotlight.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex-shrink-0 w-[300px] sm:w-[350px] md:w-[380px] snap-start"
          >
            <Link
              href={`/spotlights/${spotlight.slug}`}
              className="group block bg-white rounded-2xl border border-coffee-dark/10 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden bg-coffee-dark/5">
                {spotlight.heroImage ? (
                  <Image
                    src={spotlight.heroImage}
                    alt={spotlight.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="380px"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-terracotta/20 to-gold/10">
                    <Compass size={36} className="text-terracotta" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/70 via-coffee-dark/15 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs font-bold text-white bg-coffee-dark/80 backdrop-blur-md rounded-full px-3 py-1 border border-white/20">
                    {spotlight.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-coffee-dark mb-1.5 group-hover:text-terracotta transition-colors">
                  {spotlight.title}
                </h3>
                <p className="text-xs font-semibold text-terracotta mb-2.5 flex items-center gap-1">
                  <MapPin size={12} />
                  {spotlight.origin}
                </p>
                <p className="text-sm text-coffee-text/70 leading-relaxed mb-4 line-clamp-2">
                  {spotlight.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
                  <div className="flex items-center gap-3 text-xs text-coffee-text/60 font-medium">
                    <span className="flex items-center gap-1">
                      <Users size={13} className="text-terracotta" />
                      {spotlight.farmerCount} farmers
                    </span>
                    <span>• {spotlight.productCount} products</span>
                  </div>
                  <span className="text-xs font-bold text-terracotta flex items-center gap-1 group-hover:gap-2 transition-all">
                    Explore
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Luxury Gold Progress Track Indicator */}
      <div className="mt-4 flex items-center justify-between max-w-xs mx-auto">
        <span className="text-[11px] font-bold text-coffee-text/40 tracking-wider uppercase">SCROLL COLLECTION</span>
        <div className="w-40 h-1.5 bg-coffee-dark/10 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-terracotta rounded-full"
            style={{ width: `${Math.max(15, scrollProgress)}%` }}
            transition={{ type: 'spring', damping: 20 }}
          />
        </div>
      </div>
    </section>
  );
}
