'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Circle, Globe2, FileCheck, ShieldCheck } from 'lucide-react';
import { usersApi } from '@/lib/api';
import type { ExportRequirement, User } from '@/types';

const defaultRequirements: ExportRequirement[] = [
  {
    id: 'quality-audit',
    label: 'Quality and traceability audit',
    description: 'Ensure harvest sourcing, fermentation, and drying processes are documented and verifiable.',
    completed: false,
    action: 'Upload documents',
  },
  {
    id: 'packaging-standards',
    label: 'Export-grade packaging review',
    description: 'Confirm packaging materials, labeling, and temperature control meet destination requirements.',
    completed: false,
    action: 'Review checklist',
  },
  {
    id: 'phytosanitary',
    label: 'Phytosanitary compliance',
    description: 'Verify plant health certifications required by destination authorities.',
    completed: false,
  },
  {
    id: 'documentation',
    label: 'Export paperwork readiness',
    description: 'Prepare commercial invoice, packing list, and certificate of origin.',
    completed: false,
    action: 'Prepare docs',
  },
];

export default function ExportReadinessPage() {
  const [selectedCountry, setSelectedCountry] = useState('Singapore');
  const [requirements, setRequirements] = useState<ExportRequirement[]>(defaultRequirements);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const response = await usersApi.getMe();
      if (response.success && response.data) {
        setUser(response.data);
      }
      setLoading(false);
    }

    loadUser();
  }, []);

  const toggleCheck = (id: string) => {
    setRequirements((prev) =>
      prev.map((req) => (req.id === id ? { ...req, completed: !req.completed } : req))
    );
  };

  const completedCount = requirements.filter((r) => r.completed).length;
  const percentage = Math.round((completedCount / requirements.length) * 100);

  if (loading) {
    return (
      <div className="editorial-container py-20">
        <div className="space-y-4">
          <div className="h-8 w-64 rounded-lg bg-coffee-dark/5 animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className="h-40 rounded-2xl bg-coffee-dark/5 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user?.farmer) {
    return (
      <div className="editorial-container py-20 text-center">
        <span className="text-4xl mb-4 block">🔒</span>
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Export readiness unavailable</h1>
        <p className="text-sm text-coffee-text/60 mb-4">Please login with your farmer account to access export readiness tools.</p>
        <Link href="/auth/login" className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">
          ← Go to Login
        </Link>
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
          <Globe2 size={20} className="text-terracotta" />
          <span className="text-xs font-medium text-terracotta tracking-widest uppercase">Export Readiness Checker</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-2">
          Prepare Your Commodities for Global Export
        </h1>
        <p className="text-sm text-coffee-text/60">
          Check regulatory, packaging, and quality requirements for international markets from your farm profile.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main Readiness Panel (2 cols) */}
        <div className="lg:col-span-2 space-y-6 order-2 lg:order-1">
          {/* Target Country Selector */}
          <div className="bg-cream-surface rounded-xl border border-border-subtle p-5">
            <label className="block text-xs font-medium text-coffee-text/60 uppercase tracking-wider mb-2">
              Select Destination Country
            </label>
            <div className="flex flex-wrap gap-2">
              {['Singapore', 'Japan', 'European Union', 'United States', 'Australia'].map((country) => (
                <button
                  key={country}
                  onClick={() => setSelectedCountry(country)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors ${
                    selectedCountry === country
                      ? 'border-terracotta bg-terracotta text-cream-base shadow-sm'
                      : 'border-border-subtle bg-cream-base text-coffee-text/70 hover:border-terracotta'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>
          </div>

          {/* Progress Overview Card */}
          <div className="bg-cream-surface rounded-xl border border-border-subtle p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">
                  Readiness Score ({selectedCountry})
                </span>
                <h2 className="font-serif text-3xl font-bold text-coffee-dark mt-1">
                  {percentage}% Ready
                </h2>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-coffee-dark">{completedCount}</span>
                <span className="text-xs text-coffee-text/50"> / {requirements.length} Passed</span>
              </div>
            </div>

            <div className="w-full bg-coffee-text/10 h-3 rounded-full overflow-hidden mb-2">
              <motion.div
                className="bg-terracotta h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
            <p className="text-xs text-coffee-text/50">
              {percentage >= 80
                ? 'Your farm is highly eligible for direct export orders.'
                : 'Complete the remaining checklist items below to qualify.'}
            </p>
          </div>

          {/* Requirements Checklist */}
          <div className="bg-cream-surface rounded-xl border border-border-subtle p-6">
            <h3 className="font-serif text-lg font-bold text-coffee-dark mb-4">
              Export Checklist
            </h3>

            <div className="space-y-4">
              {requirements.map((req) => (
                <div
                  key={req.id}
                  onClick={() => toggleCheck(req.id)}
                  className="flex items-start gap-4 p-3.5 rounded-xl bg-cream-base border border-border-subtle hover:border-terracotta/40 transition-colors cursor-pointer"
                >
                  <button type="button" className="mt-0.5 flex-shrink-0">
                    {req.completed ? (
                      <CheckCircle2 size={20} className="text-green-600" />
                    ) : (
                      <Circle size={20} className="text-coffee-text/20" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className={`text-sm font-semibold ${req.completed ? 'text-coffee-dark' : 'text-coffee-dark/70'}`}>
                        {req.label}
                      </p>
                      {req.action && !req.completed && (
                        <span className="text-[11px] font-medium text-terracotta hover:underline">
                          {req.action} →
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-coffee-text/60 mt-0.5">{req.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Assistance Sidebar */}
        <div className="space-y-6 order-1 lg:order-2">
          <div className="bg-cream-surface rounded-xl border border-border-subtle p-6">
            <ShieldCheck size={24} className="text-gold mb-3" />
            <h3 className="font-serif text-base font-bold text-coffee-dark mb-2">
              Flantara Export Certification Support
            </h3>
            <p className="text-xs text-coffee-text/70 leading-relaxed mb-4">
              Need assistance with Phytosanitary certificates, Geographical Indication, or lab testing?
              Our trade compliance specialists assist registered farmers.
            </p>
            <button className="w-full py-2.5 rounded-xl bg-cta-primary text-cream-base text-xs font-semibold hover:bg-cta-primary-hover transition-colors">
              Request Compliance Assistance
            </button>
          </div>

          <div className="bg-cream-surface rounded-xl border border-border-subtle p-6">
            <FileCheck size={24} className="text-terracotta mb-3" />
            <h3 className="font-serif text-base font-bold text-coffee-dark mb-2">
              Verified Documents
            </h3>
            <div className="space-y-2 text-xs text-coffee-text/70">
              <div className="flex justify-between py-1 border-b border-border-subtle">
                <span>Business License (NIB)</span>
                <span className="text-green-700 font-medium">Verified</span>
              </div>
              <div className="flex justify-between py-1 border-b border-border-subtle">
                <span>Land Provenance Certificate</span>
                <span className="text-green-700 font-medium">Verified</span>
              </div>
              <div className="flex justify-between py-1">
                <span>EU Organic Certificate</span>
                <span className="text-gold font-medium">In Review</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
