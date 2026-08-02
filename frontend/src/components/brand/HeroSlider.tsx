'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShieldCheck, MapPin } from 'lucide-react';
import { MatchScore } from '@/components/ai/MatchScore';

const slides = [
  {
    id: 'slide-1',
    title: 'Sulawesi Single-Origin Cacao',
    origin: 'Highlands of South Sulawesi (600m ASL)',
    farmer: 'Bu Sari (Sari Bumi Lestari)',
    score: 94,
    image: '/images/hero/hero-main.png',
    flavorNotes: ['Deep Cocoa', 'Roasted', 'Caramel'],
    badge: 'GRADE A FERMENTED',
  },
  {
    id: 'slide-2',
    title: 'East Java Premium Vanilla',
    origin: 'Volcanic Slopes of East Java (800m ASL)',
    farmer: 'Bu Juwita (Juwita Lestari)',
    score: 95,
    image: '/images/spotlights/java-vanilla.jpg',
    flavorNotes: ['Warm Vanilla', 'Floral', 'Creamy'],
    badge: 'HAND-POLLINATED CURED',
  },
  {
    id: 'slide-3',
    title: 'Java Preanger Arabica Micro-Lot',
    origin: 'Priangan Highlands, Java (1,200m ASL)',
    farmer: 'Bu Fitri (Fitri Organik)',
    score: 92,
    image: '/images/products/coffee-1.jpg',
    flavorNotes: ['Jasmine', 'Stone Fruit', 'Bright Acidity'],
    badge: 'EU ORGANIC CERTIFIED',
  },
  {
    id: 'slide-4',
    title: 'Kalimantan Wild Harvest Cinnamon',
    origin: 'Ancient Forests of Borneo (450m ASL)',
    farmer: 'Pak Adi (Adi Tani Sejahtera)',
    score: 90,
    image: '/images/products/cinnamon-1.jpg',
    flavorNotes: ['Sweet Spice', 'Aromatic', 'Low Coumarin'],
    badge: 'WILD HARVEST PROVENANCE',
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[current];

  return (
    <div
      className="p-3 rounded-3xl bg-white border border-coffee-dark/15 shadow-2xl relative w-full flex flex-col gap-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slider Image Container */}
      <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[420px] w-full rounded-2xl overflow-hidden bg-coffee-dark/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.title}
              fill
              className="object-cover"
              priority
              sizes="40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/75 via-coffee-dark/15 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Left & Right Controls */}
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-coffee-dark flex items-center justify-center backdrop-blur-md shadow-md transition-all z-20 hover:scale-110"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-coffee-dark flex items-center justify-center backdrop-blur-md shadow-md transition-all z-20 hover:scale-110"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dot Pagination */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 z-20 bg-coffee-dark/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2 rounded-full transition-all ${
                current === idx ? 'w-6 bg-gold' : 'w-2 bg-white/50 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Dynamic Traceability Passport Card — below image */}
      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-md border border-coffee-dark/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-border-subtle">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-gold" />
                <span className="text-[10px] font-bold text-coffee-dark tracking-wider uppercase">
                  Flantara Traceability Pass
                </span>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-gold/15 text-coffee-dark border border-gold/40 font-bold uppercase truncate max-w-[100px]">
                {activeSlide.badge}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <MatchScore score={activeSlide.score} size="sm" />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-coffee-dark truncate">{activeSlide.title}</h4>
                <p className="text-[10px] text-coffee-text/70 flex items-center gap-1 mt-0.5 truncate">
                  <MapPin size={9} className="text-terracotta flex-shrink-0" />
                  {activeSlide.origin}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
