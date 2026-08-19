'use client';

import { useState } from 'react';
import { TrendingUp, Globe2, Award, ShieldCheck, ArrowRight, Layers, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const RADAR_MARKETS = [
  {
    country: 'Uni Eropa (Jerman & Belanda)',
    flag: '🇪🇺',
    commodityNeeded: 'Kakao Trinitario & Vanili Gourmet',
    monthlyDemandTon: '450 Ton / Bulan',
    yoyGrowth: '+22.4%',
    compliance: 'EU Deforestation Regulation (EUDR) & Organic EU',
    topRequirement: 'Sertifikat asal lahan (Geo-location tracking) & Bebas Pekerja Anak.',
    urgency: 'HIGH_DEMAND',
  },
  {
    country: 'Amerika Serikat (US)',
    flag: '🇺🇸',
    commodityNeeded: 'Polong Vanili Planifolia & Kayu Manis',
    monthlyDemandTon: '320 Ton / Bulan',
    yoyGrowth: '+18.7%',
    compliance: 'FDA Registered & USDA Organic',
    topRequirement: 'Kadar Vanillin > 2.0% dan kelembaban polong terukur 20-25%.',
    urgency: 'URGENT',
  },
  {
    country: 'Jepang (Asia Timur)',
    flag: '🇯🇵',
    commodityNeeded: 'Kopi Arabika Spesialisasi Gayo & Flores',
    monthlyDemandTon: '280 Ton / Bulan',
    yoyGrowth: '+14.2%',
    compliance: 'JAS Organic & Single-Origin Certification',
    topRequirement: 'Score Cupping Q-Grader 85+ dan kadar cacat biji < 2%.',
    urgency: 'STABLE',
  },
  {
    country: 'Tiongkok & Hong Kong',
    flag: '🇨🇳',
    commodityNeeded: 'Manggis & Buah Tropis Ekspor',
    monthlyDemandTon: '600 Ton / Bulan',
    yoyGrowth: '+28.0%',
    compliance: 'GACC Phytosanitary & Karantina Tiongkok',
    topRequirement: 'Kemasan cold-chain 5kg dengan perlakuan uap panas (VHT).',
    urgency: 'HIGH_DEMAND',
  },
];

export default function RadarToolPage() {
  return (
    <div className="bg-cream-base min-h-screen pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-b from-coffee-dark via-coffee-dark/95 to-cream-base text-cream-base pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-semibold uppercase tracking-wider mb-3">
            <Globe2 size={14} />
            Global Export Intelligence Radar
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream-base">
            Radar Tren Pasar Global & Permintaan Ekspor
          </h1>
          <p className="text-cream-base/80 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Pantau volume permintaan riil dari jaringan importir mancanegara, regulasi kepatuhan ekspor (EUDR, USDA, JAS), dan komoditas dengan pertumbuhan tertinggi.
          </p>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6">
        {/* Radar Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {RADAR_MARKETS.map((m, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-border-subtle shadow-md hover:shadow-card transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{m.flag}</span>
                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full text-white uppercase tracking-wider ${
                    m.urgency === 'URGENT'
                      ? 'bg-red-500'
                      : m.urgency === 'HIGH_DEMAND'
                      ? 'bg-terracotta'
                      : 'bg-emerald-600'
                  }`}>
                    {m.urgency.replace('_', ' ')}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-coffee-dark mb-1">{m.country}</h3>
                <p className="text-xs font-bold text-terracotta mb-4">{m.commodityNeeded}</p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-cream-base/80 border border-border-subtle">
                    <span className="text-[10px] text-coffee-dark/50 font-bold block">Volume Impor / Bulan</span>
                    <span className="font-serif text-lg font-extrabold text-coffee-dark">{m.monthlyDemandTon}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                    <span className="text-[10px] text-emerald-800/60 font-bold block">Pertumbuhan YoY</span>
                    <span className="font-serif text-lg font-extrabold text-emerald-700">{m.yoyGrowth}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-coffee-dark/80 pt-3 border-t border-border-subtle">
                  <div className="flex items-start gap-2">
                    <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold text-coffee-dark block">Standar Kepatuhan Negara Tujuan:</strong>
                      <span className="text-coffee-dark/70">{m.compliance}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 pt-1">
                    <CheckCircle2 size={16} className="text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold text-coffee-dark block">Spesifikasi Utama Disukai Buyer:</strong>
                      <span className="text-coffee-dark/70">{m.topRequirement}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                <span className="text-xs text-coffee-dark/60 font-medium">Terhubung via Kontrak Flantara</span>
                <Link
                  href="/pre-order"
                  className="px-4 py-2 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1"
                >
                  Buka Pre-Order Sourcing <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
