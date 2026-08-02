'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ShieldCheck, Award, CheckCircle2, Lock, ArrowRight, FileCheck, MapPin } from 'lucide-react';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { TrustTier } from '@/types';
import { cn } from '@/lib/utils';

const tiersData = [
  {
    tier: TrustTier.IN_PROGRESS,
    title: 'Tier 1: In Progress',
    shortDesc: 'Basic identity & farm registration.',
    badgeLabel: 'In Progress',
    icon: Shield,
    checklist: [
      { label: 'Indonesian Identity Card (KTP/NIB) Check', completed: true },
      { label: 'Farm Location Mapping & GPS Verification', completed: true },
      { label: 'Basic Commodity Self-Declaration', completed: true },
      { label: 'Platform Sourcing Onboarding', completed: true },
      { label: '3+ Trade Transaction Verification', completed: false },
      { label: 'Third-Party Lab Quality Testing', completed: false },
    ],
    details: 'Initial onboarding stage where farmer identity, land coordinates, and business registration are validated.',
  },
  {
    tier: TrustTier.VERIFIED,
    title: 'Tier 2: Verified by Platform',
    shortDesc: 'Audit of identity, soil, and trading history.',
    badgeLabel: 'Verified by Platform',
    icon: ShieldCheck,
    checklist: [
      { label: 'Indonesian Identity Card (KTP/NIB) Check', completed: true },
      { label: 'Farm Location Mapping & GPS Verification', completed: true },
      { label: 'Verified Soil Composition & Altitude Data', completed: true },
      { label: 'Successful Escrow Trade History (3+ Orders)', completed: true },
      { label: 'Direct Platform Physical Audit', completed: true },
      { label: 'Export Phytosanitary Documentation', completed: false },
    ],
    details: 'Rigorous audit passed. Farmer has proven trade records, verified land altitude/soil, and physical crop audits.',
  },
  {
    tier: TrustTier.CERTIFIED,
    title: 'Tier 3: Certified (Global Export)',
    shortDesc: 'Official organic, fair trade & GI certificates.',
    badgeLabel: 'Certified',
    icon: Award,
    checklist: [
      { label: 'Indonesian Identity Card (KTP/NIB) Check', completed: true },
      { label: 'Farm Location Mapping & GPS Verification', completed: true },
      { label: 'EU / USDA Organic Certification', completed: true },
      { label: 'Fair Trade & Agroforestry Audit', completed: true },
      { label: 'Geographical Indication (GI) Provenance', completed: true },
      { label: 'Phytosanitary Export Approval', completed: true },
    ],
    details: 'Highest provenance tier. Backed by internationally recognized organic, Fair Trade, and Geographical Indication certificates.',
  },
];

export function TrustFrameworkSection() {
  const [activeTier, setActiveTier] = useState<TrustTier>(TrustTier.VERIFIED);
  const activeData = tiersData.find((t) => t.tier === activeTier) || tiersData[1];

  return (
    <section id="trust" className="bg-cream-surface py-16 md:py-24 border-y border-border-subtle overflow-hidden">
      <div className="editorial-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-terracotta/10 border border-terracotta/20 mb-3">
              <ShieldCheck size={14} className="text-terracotta" />
              <span className="text-xs font-bold text-terracotta tracking-wider uppercase">
                Interactive Trust Framework
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-coffee-dark mb-4">
              Verified provenance. Trusted sourcing.
            </h2>
            <p className="text-base text-coffee-text/80 leading-relaxed">
              Explore how Flantara verifies every single-origin grower across 3 trust tiers — ensuring 100% transparent auditability for global B2B buyers.
            </p>
          </motion.div>
        </div>

        {/* Interactive Tab Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl mx-auto mb-8 md:mb-10">
          {tiersData.map((item) => {
            const isActive = activeTier === item.tier;
            const Icon = item.icon;

            return (
              <button
                key={item.tier}
                onClick={() => setActiveTier(item.tier)}
                className={cn(
                  'relative p-4 md:p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer',
                  isActive
                    ? 'bg-white border-terracotta shadow-xl ring-2 ring-terracotta/20 scale-[1.02]'
                    : 'bg-white/60 border-border-subtle hover:bg-white hover:border-coffee-dark/20'
                )}
              >
                <div className="flex items-center justify-between mb-2 md:mb-3">
                  <div
                    className={cn(
                      'w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center transition-colors',
                      isActive ? 'bg-terracotta text-white' : 'bg-coffee-dark/5 text-coffee-dark'
                    )}
                  >
                    <Icon size={18} />
                  </div>
                  {isActive && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-terracotta/10 text-terracotta border border-terracotta/20">
                      ACTIVE
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-sm md:text-base font-bold text-coffee-dark mb-0.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] md:text-xs text-coffee-text/70 leading-snug">{item.shortDesc}</p>
              </button>
            );
          })}
        </div>

        {/* Interactive Detailed Proof Card */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTier}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl border border-coffee-dark/15 p-6 md:p-8 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Info (5 Cols) */}
                <div className="lg:col-span-5 space-y-4">
                  <TrustBadge tier={activeData.tier} size="lg" />

                  <h3 className="font-serif text-2xl font-bold text-coffee-dark">
                    {activeData.title}
                  </h3>

                  <p className="text-sm text-coffee-text/80 leading-relaxed font-normal">
                    {activeData.details}
                  </p>

                  <div className="p-4 rounded-2xl bg-cream-surface border border-border-subtle text-xs space-y-2">
                    <div className="flex items-center justify-between text-coffee-text/60">
                      <span>Sample Grower Badge:</span>
                      <span className="font-bold text-coffee-dark">Bu Sari (Sari Bumi Lestari)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-terracotta font-medium">
                      <MapPin size={12} />
                      <span>South Sulawesi • Verified Single-Origin</span>
                    </div>
                  </div>
                </div>

                {/* Right Checklist Proof (7 Cols) */}
                <div className="lg:col-span-7 bg-cream-surface rounded-2xl p-5 md:p-6 border border-border-subtle">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-border-subtle">
                    <span className="text-xs font-bold text-coffee-dark tracking-wider uppercase flex items-center gap-1.5">
                      <FileCheck size={14} className="text-terracotta" />
                      Verification Checklist Audit
                    </span>
                    <span className="text-[11px] font-semibold text-coffee-text/60">
                      {activeData.checklist.filter((c) => c.completed).length} / {activeData.checklist.length} Passed
                    </span>
                  </div>

                  <div className="space-y-3">
                    {activeData.checklist.map((item) => (
                      <div
                        key={item.label}
                        className={cn(
                          'flex items-center gap-3 p-2.5 rounded-xl border transition-colors',
                          item.completed
                            ? 'bg-white border-green-200 text-coffee-dark shadow-sm'
                            : 'bg-coffee-dark/5 border-transparent text-coffee-text/40'
                        )}
                      >
                        {item.completed ? (
                          <CheckCircle2 size={16} className="text-green-600 flex-shrink-0" />
                        ) : (
                          <Lock size={16} className="text-coffee-text/30 flex-shrink-0" />
                        )}
                        <span className="text-xs font-semibold">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
