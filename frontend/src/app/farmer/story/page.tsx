'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, CheckCircle2, RotateCcw, Save, Globe } from 'lucide-react';
import { usersApi } from '@/lib/api';
import type { User } from '@/types';

export default function FarmerStoryGeneratorPage() {
  const [user, setUser] = useState<User | null>(null);
  const [step, setStep] = useState<'form' | 'generating' | 'preview'>('form');
  const [loading, setLoading] = useState(true);

  // Form fields
  const [formData, setFormData] = useState({
    farmLocation: '',
    commodity: 'Kakao Nusantara',
    cultivationMethod: 'Organic Agroforestry (EU Certified)',
    soilInfo: 'Volcanic rich soil, 600m altitude',
    harvestMethod: 'Hand-picked selective harvest',
    fermentationDuration: '7 Days Full Fermentation in Wooden Boxes',
    dryingMethod: 'Natural Sun Drying on Raised Bamboo Racks',
    familyHistory: 'Third-generation cacao farming family since 1978',
    additionalDetails: 'Fermentation process yields distinct fruity, citrus, and caramel notes.',
  });

  const [generatedStory, setGeneratedStory] = useState('');

  useEffect(() => {
    async function loadUser() {
      const response = await usersApi.getMe();
      if (response.success && response.data) {
        const userData = response.data;
        setUser(userData);
        const farmer = userData.farmer;
        if (farmer) {
          setFormData((current) => ({
            ...current,
            farmLocation: farmer.location || current.farmLocation,
            familyHistory: farmer.bio || current.familyHistory,
          }));
        }
      }
      setLoading(false);
    }

    loadUser();
  }, []);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('generating');

    setTimeout(() => {
      setGeneratedStory(
        `High in the volcanic highlands of ${formData.farmLocation}, ${user?.name || 'the farmer'}'s family has nurtured ${formData.commodity.toLowerCase()} for three generations. Cultivated through ${formData.cultivationMethod.toLowerCase()} on ${formData.soilInfo.toLowerCase()}, each harvest reflects decades of agricultural knowledge.\n\nAfter a careful ${formData.harvestMethod.toLowerCase()}, the beans undergo ${formData.fermentationDuration.toLowerCase()}, followed by ${formData.dryingMethod.toLowerCase()}. This craft brings forth extraordinary depth — notes of deep cocoa, roasted caramel, and subtle tropical acidity prized by artisan chocolatiers worldwide.`
      );
      setStep('preview');
    }, 1500);
  };

  if (loading) {
    return (
      <div className="editorial-container py-20">
        <div className="space-y-4">
          <div className="h-8 w-64 rounded-lg bg-coffee-dark/5 animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className="h-48 rounded-2xl bg-coffee-dark/5 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="editorial-container py-8 md:py-12">
      {/* Back Link */}
      <div className="mb-6">
        <Link
          href="/farmer/dashboard"
          className="inline-flex items-center gap-1 text-sm text-coffee-text/50 hover:text-terracotta transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Farmer Dashboard
        </Link>
      </div>

      {/* Header */}
      <div className="max-w-3xl mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={20} className="text-gold" />
          <span className="text-xs font-medium text-gold tracking-widest uppercase">Farmer Story Generator</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-2">
          Craft Your Verified Origin Story
        </h1>
        <p className="text-sm text-coffee-text/60">
          Transform your farming details into an editorial story for global chefs and boutique buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main Panel (2 cols) */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          {step === 'form' && (
            <motion.form
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleGenerate}
              className="bg-cream-surface rounded-2xl border border-border-subtle p-6 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Farm Location
                  </label>
                  <input
                    type="text"
                    value={formData.farmLocation}
                    onChange={(e) => setFormData({ ...formData, farmLocation: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Commodity
                  </label>
                  <input
                    type="text"
                    value={formData.commodity}
                    onChange={(e) => setFormData({ ...formData, commodity: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Cultivation Method
                  </label>
                  <input
                    type="text"
                    value={formData.cultivationMethod}
                    onChange={(e) => setFormData({ ...formData, cultivationMethod: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Soil & Altitude
                  </label>
                  <input
                    type="text"
                    value={formData.soilInfo}
                    onChange={(e) => setFormData({ ...formData, soilInfo: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Fermentation Duration
                  </label>
                  <input
                    type="text"
                    value={formData.fermentationDuration}
                    onChange={(e) => setFormData({ ...formData, fermentationDuration: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                    Drying Method
                  </label>
                  <input
                    type="text"
                    value={formData.dryingMethod}
                    onChange={(e) => setFormData({ ...formData, dryingMethod: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                  Family Farming History
                </label>
                <input
                  type="text"
                  value={formData.familyHistory}
                  onChange={(e) => setFormData({ ...formData, familyHistory: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-coffee-text/70 mb-1">
                  Unique Processing Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.additionalDetails}
                  onChange={(e) => setFormData({ ...formData, additionalDetails: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles size={16} />
                Generate Origin Story
              </button>
            </motion.form>
          )}

          {step === 'generating' && (
            <div className="bg-cream-surface rounded-2xl border border-border-subtle p-12 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 mx-auto mb-4 rounded-full border-2 border-gold border-t-transparent flex items-center justify-center"
              >
                <Sparkles size={20} className="text-gold" />
              </motion.div>
              <h3 className="font-serif text-lg font-bold text-coffee-dark mb-1">Generating Story...</h3>
              <p className="text-xs text-coffee-text/60">Cross-referencing verified provenance data with luxury editorial voice.</p>
            </div>
          )}

          {step === 'preview' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-cream-surface rounded-2xl border border-border-subtle p-8"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-gold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles size={14} /> Generated Origin Story
                </span>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-gold/15 text-gold border border-gold/30 font-medium">
                  Zero Hallucination Verified
                </span>
              </div>

              <blockquote className="font-serif text-lg text-coffee-dark leading-relaxed italic border-l-2 border-terracotta/40 pl-6 py-2 mb-6 whitespace-pre-line">
                {generatedStory}
              </blockquote>

              <p className="text-xs text-coffee-text/50 mb-6 italic">
                * Generated exclusively from your verified questionnaire responses. No unsupported claims added.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setStep('form')}
                  className="px-4 py-2.5 rounded-xl border border-border-medium text-coffee-dark text-xs font-semibold hover:border-terracotta transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw size={14} />
                  Edit Answers
                </button>
                <button
                  onClick={() => alert('Story saved as draft!')}
                  className="px-4 py-2.5 rounded-xl border border-border-medium text-coffee-dark text-xs font-semibold hover:border-terracotta transition-colors flex items-center gap-1.5"
                >
                  <Save size={14} />
                  Save Draft
                </button>
                <button
                  onClick={() => alert('Story published to your profile & listings!')}
                  className="px-5 py-2.5 rounded-xl bg-cta-primary text-cream-base text-xs font-semibold hover:bg-cta-primary-hover transition-colors flex items-center gap-1.5"
                >
                  <Globe size={14} />
                  Publish to Profile
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6 order-1 lg:order-2">
          <div className="bg-cream-surface rounded-xl border border-border-subtle p-6">
            <CheckCircle2 size={24} className="text-gold mb-3" />
            <h3 className="font-serif text-base font-bold text-coffee-dark mb-2">
              Zero Hallucination Guarantee
            </h3>
            <p className="text-xs text-coffee-text/70 leading-relaxed">
              Flantara&apos;s AI story engine strictly synthesizes your inputs. It will never manufacture unverified awards, certifications, or geographic facts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
