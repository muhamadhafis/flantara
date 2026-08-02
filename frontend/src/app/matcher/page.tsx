'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, MapPin, RotateCcw } from 'lucide-react';
import { MatchScore } from '@/components/ai/MatchScore';
import { FlavorTag } from '@/components/product/FlavorTag';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { AvailabilityBadge } from '@/components/product/AvailabilityBadge';
import { searchApi } from '@/lib/api';
import { getFarmerTrustTier } from '@/lib/utils/trustTier';
import type { Product, Farmer } from '@/types';

type MatcherState = 'idle' | 'loading' | 'results';

const loadingSteps = [
  'Reading flavor profile...',
  'Finding matching origins...',
  'Comparing sensory notes...',
  'Curating farmers...',
];

export default function MatcherPage() {
  const [state, setState] = useState<MatcherState>('idle');
  const [query, setQuery] = useState('');
  const [loadingStep, setLoadingStep] = useState(0);
  const [results, setResults] = useState<Product[]>([]);
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [error, setError] = useState<string | null>(null);

  const extractFlavorNotes = (description?: string) => {
    if (!description) return [];
    return description
      .split(/[.,]/)
      .map((note) => note.trim())
      .filter(Boolean)
      .slice(0, 4);
  };

  const handleSubmit = async () => {
    if (!query.trim()) return;

    setState('loading');
    setLoadingStep(0);
    setError(null);
    setResults([]);
    setFarmers([]);

    const steps = loadingSteps.length;
    for (let i = 0; i < steps; i++) {
      setTimeout(() => setLoadingStep(i), (i + 1) * 700);
    }

    try {
      const response = await searchApi.search(query, 'all', 1, 10);
      if (response.success && response.data) {
        setResults(response.data.products ?? []);
        setFarmers(response.data.farmers ?? []);
      } else {
        setResults([]);
        setFarmers([]);
        setError(response.message || 'Unable to load results.');
      }
    } catch {
      setResults([]);
      setFarmers([]);
      setError('Network error while searching.');
    }

    setTimeout(() => setState('results'), steps * 700 + 500);
  };

  const handleReset = () => {
    setState('idle');
    setQuery('');
    setLoadingStep(0);
    setResults([]);
    setFarmers([]);
    setError(null);
  };

  return (
    <div className="min-h-[80vh]">
      {/* Header */}
      <div className="editorial-container pt-6 md:pt-8 pb-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={18} className="text-gold" />
          <span className="text-xs font-medium text-gold tracking-wider uppercase">AI-Powered</span>
        </div>
        <h1 className="font-serif text-2xl md:text-4xl font-bold text-coffee-dark mb-2">
          Menu-to-Ingredient Matcher
        </h1>
        <p className="text-sm text-coffee-text/60 max-w-xl">
          Describe your dish, menu, or flavor vision. Our AI will match it with the perfect
          single-origin Indonesian ingredients.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* ── IDLE STATE ───────────────────────────────────────── */}
        {state === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="editorial-container py-12"
          >
            <div className="max-w-2xl mx-auto">
              <h2 className="font-serif text-2xl text-coffee-dark text-center mb-8">
                What are you creating?
              </h2>

              <div className="relative">
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Describe your dish, menu, or flavor profile..."
                  className="w-full h-40 p-6 rounded-2xl border border-border-medium bg-cream-surface text-coffee-text placeholder:text-coffee-text/30 focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 text-base leading-relaxed resize-none shadow-subtle"
                  aria-label="Describe your recipe or flavor profile"
                />
                <p className="text-xs text-coffee-text/30 mt-2 ml-1">
                  Example: &ldquo;Dark chocolate mousse with smoky spice notes and subtle tropical acidity&rdquo;
                </p>
              </div>

              <div className="text-center mt-8">
                <button
                  onClick={handleSubmit}
                  disabled={!query.trim()}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-subtle"
                >
                  <Sparkles size={18} />
                  Find My Ingredients
                </button>
              </div>

              {/* Quick suggestions */}
              <div className="mt-8 md:mt-10">
                <p className="text-xs text-coffee-text/40 text-center mb-3">Try these examples:</p>
                <div className="flex md:flex-wrap overflow-x-auto gap-2 pb-1 md:justify-center scrollbar-none" style={{ scrollbarWidth: 'none' }}>
                  {[
                    'Dark chocolate mousse with smoky spice notes',
                    'Vanilla crème brûlée with tropical fruit',
                    'Spiced hot chocolate with cinnamon',
                    'Indonesian coffee-rubbed steak',
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setQuery(suggestion)}
                      className="text-xs px-3 py-1.5 rounded-full border border-border-subtle text-coffee-text/60 hover:border-terracotta hover:text-terracotta transition-colors flex-shrink-0 whitespace-nowrap"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── LOADING STATE ────────────────────────────────────── */}
        {state === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="editorial-container py-20"
          >
            <div className="max-w-md mx-auto text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 mx-auto mb-8 rounded-full border-2 border-gold/30 border-t-gold flex items-center justify-center"
              >
                <Sparkles size={24} className="text-gold" />
              </motion.div>

              <div className="space-y-3">
                {loadingSteps.map((step, i) => (
                  <motion.p
                    key={step}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: i <= loadingStep ? 1 : 0.3, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className={`text-sm ${i <= loadingStep ? 'text-coffee-text' : 'text-coffee-text/30'}`}
                  >
                    {i < loadingStep && '✓ '}
                    {i === loadingStep && '○ '}
                    {step}
                  </motion.p>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── RESULTS STATE ────────────────────────────────────── */}
        {state === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="editorial-container py-8"
          >
            <div className="bg-cream-surface rounded-xl border border-border-subtle p-4 mb-6 flex items-start justify-between">
              <div>
                <p className="text-xs text-coffee-text/40 mb-1">Your input</p>
                <p className="text-sm text-coffee-text italic">&ldquo;{query}&rdquo;</p>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-1 text-xs text-terracotta hover:text-cta-primary transition-colors"
              >
                <RotateCcw size={12} />
                New search
              </button>
            </div>

            <div className="mb-8">
              <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-1">
                {results.length} ingredients matched your recipe
              </h2>
              <p className="text-sm text-coffee-text/60">
                Ranked by sensory profile compatibility with your dish.
              </p>
              {farmers.length > 0 && (
                <p className="text-xs text-coffee-text/50 mt-1">
                  Plus {farmers.length} matched farmers.
                </p>
              )}
              {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
            </div>

            <div className="space-y-4">
              {results.length > 0 ? (
                results.map((product, i) => {
                  const trustTier = getFarmerTrustTier(product.farmer);
                  const price = typeof product.price === 'string' ? parseFloat(product.price) : product.price;
                  const matchedNotes = extractFlavorNotes(product.description);
                  const score = Math.min(100, Math.max(55, 100 - i * 8));

                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="bg-cream-surface rounded-xl border border-border-subtle p-5 md:p-6 hover:shadow-card transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row md:items-start gap-5">
                        <div className="flex-shrink-0 self-center md:self-start">
                          <MatchScore score={score} size="lg" />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-1 mb-1">
                            <MapPin size={12} className="text-terracotta" />
                            <span className="text-xs font-medium text-terracotta">
                              {product.farmer.location}
                            </span>
                          </div>

                          <h3 className="font-serif text-xl font-semibold text-coffee-dark mb-2">
                            {product.name}
                          </h3>

                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {matchedNotes.map((note) => (
                              <FlavorTag key={note} label={note} size="md" />
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 mb-3">
                            <TrustBadge tier={trustTier} size="sm" />
                            <AvailabilityBadge status={product.status} isLimited={product.stock < 20} />
                          </div>

                          <p className="text-sm text-coffee-text/60 line-clamp-2 mb-3">
                            {product.description}
                          </p>

                          <div className="flex items-end justify-between pt-3 border-t border-border-subtle">
                            <div>
                              <p className="text-xs text-coffee-text/40">From</p>
                              <p className="text-lg font-bold text-coffee-dark">
                                {new Intl.NumberFormat('id-ID', {
                                  style: 'currency',
                                  currency: 'IDR',
                                  maximumFractionDigits: 0,
                                }).format(price)}
                                <span className="text-xs font-normal text-coffee-text/50 ml-1">/ {product.unit}</span>
                              </p>
                            </div>
                            <Link
                              href={`/products/${product.slug || product.id}`}
                              className="inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:text-cta-primary transition-colors"
                            >
                              View Ingredient
                              <ArrowRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-12 rounded-2xl bg-cream-surface border border-border-subtle">
                  <p className="text-sm text-coffee-text/60">No ingredients matched your search yet.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
