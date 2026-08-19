'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, ArrowRight, Compass } from 'lucide-react';
import type { Product } from '@/types';

interface Props {
  products: Product[];
}

export function CuratedSpotlightsCarousel({ products }: Props) {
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
    scrollRef.current.scrollBy({ left: direction === 'left' ? -380 : 380, behavior: 'smooth' });
  };

  if (!products.length) return null;

  return (
    <section className="editorial-container py-8 sm:py-16 md:py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-[11px] sm:text-sm font-bold text-terracotta tracking-widest uppercase mb-1.5 sm:mb-2">Curated Collections</p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold text-coffee-dark">Curated from the islands.</h2>
        </motion.div>

        <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
          <Link href="/explore" className="text-xs font-bold text-terracotta hover:text-cta-primary transition-colors flex items-center gap-1">
            Explore All <ArrowRight size={14} />
          </Link>
          <div className="flex items-center gap-2">
            <button onClick={() => scroll('left')} disabled={!canScrollLeft} className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all ${canScrollLeft ? 'bg-white text-coffee-dark hover:bg-terracotta hover:text-white hover:border-terracotta border-coffee-dark/15 shadow-sm' : 'bg-cream-surface text-coffee-text/30 cursor-not-allowed border-border-subtle'}`} aria-label="Scroll left"><ChevronLeft size={16} className="sm:w-[18px] sm:h-[18px]" /></button>
            <button onClick={() => scroll('right')} disabled={!canScrollRight} className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all ${canScrollRight ? 'bg-white text-coffee-dark hover:bg-terracotta hover:text-white hover:border-terracotta border-coffee-dark/15 shadow-sm' : 'bg-cream-surface text-coffee-text/30 cursor-not-allowed border-border-subtle'}`} aria-label="Scroll right"><ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" /></button>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 sm:pb-6 -mx-4 px-4 sm:-mx-6 sm:px-6 snap-x snap-mandatory scrollbar-none scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {products.map((product, i) => (
          <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="flex-shrink-0 w-[260px] sm:w-[350px] md:w-[380px] snap-start">
            <Link href={`/products/${product.id}`} className="group block bg-white rounded-2xl border border-coffee-dark/10 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative h-44 sm:h-52 overflow-hidden bg-coffee-dark/5">
                {product.images?.[0] ? (
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 260px, 380px" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-terracotta/20 to-gold/10">
                    <Compass size={32} className="text-terracotta" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/70 via-coffee-dark/15 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3">
                  <span className="text-[10px] sm:text-xs font-bold text-white bg-coffee-dark/80 backdrop-blur-md rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 border border-white/20">{product.category?.name}</span>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <h3 className="font-serif text-base sm:text-xl font-bold text-coffee-dark mb-1 group-hover:text-terracotta transition-colors line-clamp-1">{product.name}</h3>
                <p className="text-[11px] sm:text-xs font-semibold text-terracotta mb-2 flex items-center gap-1">
                  <MapPin size={12} />{product.farmer?.location}
                </p>
                <p className="text-xs sm:text-sm text-coffee-text/70 leading-relaxed mb-3 sm:mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between pt-2.5 sm:pt-3 border-t border-border-subtle">
                  <p className="text-xs sm:text-sm font-bold text-coffee-dark">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(product.price))}
                    <span className="text-[10px] sm:text-xs font-normal text-coffee-text/50 ml-0.5 sm:ml-1">/ {product.unit}</span>
                  </p>
                  <span className="text-[11px] sm:text-xs font-bold text-terracotta flex items-center gap-1 group-hover:gap-2 transition-all">Explore <ArrowRight size={12} className="sm:w-[14px] sm:h-[14px]" /></span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 sm:mt-4 flex items-center justify-between max-w-xs mx-auto">
        <span className="text-[10px] sm:text-[11px] font-bold text-coffee-text/40 tracking-wider uppercase">SCROLL COLLECTION</span>
        <div className="w-32 sm:w-40 h-1 sm:h-1.5 bg-coffee-dark/10 rounded-full overflow-hidden relative">
          <motion.div className="h-full bg-terracotta rounded-full" style={{ width: `${Math.max(15, scrollProgress)}%` }} transition={{ type: 'spring', damping: 20 }} />
        </div>
      </div>
    </section>
  );
}
