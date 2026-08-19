'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const slides = [
  {
    id: 'slide-cacao',
    title: 'Kakao Single-Origin',
    image: '/images/hero/Banner-1.png',
    link: '/explore?category=biji-kakao',
  },
  {
    id: 'slide-vanilla',
    title: 'Vanili Gourmet',
    image: '/images/hero/Banner-2.png',
    link: '/explore?category=vanilla',
  },
  {
    id: 'slide-coffee',
    title: 'Kopi Arabika',
    image: '/images/hero/Banner-3.png',
    link: '/explore?category=kopi-arabika',
  },
  {
    id: 'slide-cinnamon',
    title: 'Kayu Manis',
    image: '/images/hero/Banner-4.png',
    link: '/explore?category=kayu-manis',
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const SLIDE_DURATION = 5000; // 5 seconds per slide

  useEffect(() => {
    if (isPaused) {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      return;
    }

    autoPlayRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused, current]);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[current];

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl bg-coffee-dark border border-gold/20 shadow-2xl group touch-pan-y"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── BANNER CONTAINER MATCHING EXACT 1915x821 (2.33:1) ASPECT RATIO ──── */}
      <div className="relative w-full aspect-[1915/821] flex items-center justify-center overflow-hidden bg-coffee-dark">
        <Link href={activeSlide.link} className="absolute inset-0 z-10 block w-full h-full cursor-pointer">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, { offset }) => {
                if (offset.x < -30) {
                  handleNext();
                } else if (offset.x > 30) {
                  handlePrev();
                }
              }}
              className="relative z-0 w-full h-full"
            >
              <Image
                src={activeSlide.image}
                alt={activeSlide.title}
                fill
                className="object-contain sm:object-cover object-center w-full h-full transition-transform duration-700 hover:scale-105 select-none pointer-events-none"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1200px) 90vw, 1400px"
              />
            </motion.div>
          </AnimatePresence>
        </Link>
      </div>

      {/* ── SLIDER NAVIGATION BUTTONS ───────────────────────────────── */}
      <button
        onClick={handlePrev}
        className="absolute left-1.5 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-coffee-dark/65 hover:bg-coffee-dark/90 text-cream-base flex items-center justify-center backdrop-blur-md border border-white/20 shadow-xl transition-all hover:scale-110 active:scale-95"
        aria-label="Banner Sebelumnya"
      >
        <ChevronLeft className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-1.5 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-coffee-dark/65 hover:bg-coffee-dark/90 text-cream-base flex items-center justify-center backdrop-blur-md border border-white/20 shadow-xl transition-all hover:scale-110 active:scale-95"
        aria-label="Banner Selanjutnya"
      >
        <ChevronRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
      </button>

      {/* ── ANIMATED PROGRESS LINE INDICATOR (ALWAYS VISIBLE AT BOTTOM EDGE) ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-0.5 sm:h-1 bg-black/30 overflow-hidden pointer-events-none">
        {!isPaused && (
          <motion.div
            key={current}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
            className="h-full bg-gold"
          />
        )}
      </div>

      {/* ── BOTTOM CONTROL & PAGINATION BAR (DESKTOP ONLY) ──────────── */}
      <div className="hidden sm:flex relative z-20 bg-coffee-dark/90 backdrop-blur-md border-t border-white/10 px-4 sm:px-6 py-2 sm:py-2.5 items-center justify-between gap-4">
        {/* Play/Pause & Slide Counter */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-white/10 hover:bg-white/20 text-cream-base flex items-center justify-center transition-colors border border-white/15"
            aria-label={isPaused ? 'Jalankan Slider' : 'Jeda Slider'}
          >
            {isPaused ? <Play size={12} className="text-gold" /> : <Pause size={12} className="text-gold" />}
          </button>
          <span className="text-xs font-mono font-bold text-gold">
            0{current + 1}<span className="text-cream-base/40 font-normal">/0{slides.length}</span>
          </span>
        </div>

        {/* Slide Indicator Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-0.5 scrollbar-none max-w-full">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrent(idx)}
              className={`relative px-3 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap border ${
                current === idx
                  ? 'bg-gold text-coffee-dark border-gold font-bold shadow-md scale-105'
                  : 'bg-white/5 text-cream-base/70 hover:bg-white/15 hover:text-white border-white/10'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${current === idx ? 'bg-coffee-dark' : 'bg-gold/60'}`} />
              <span className="truncate max-w-[170px]">{slide.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
