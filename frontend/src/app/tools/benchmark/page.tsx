'use client';

import { useState } from 'react';
import { BarChart3, TrendingUp, DollarSign, Award, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const BENCHMARK_ITEMS = [
  {
    name: 'Biji Kakao Fermentasi Trinitario',
    code: 'KAKAO-BERAU',
    basePrice: 125000,
    fobPriceUsd: 8.2,
    moistureOpt: '7.0%',
    region: 'Berau, Kaltim',
    minPrice: 110000,
    maxPrice: 140000,
    trend: '+12.4% (Pasar Eropa)',
    grades: [
      { grade: 'Grade A Super (Fermentasi 6 Hari)', price: 135000 },
      { grade: 'Grade B (Fermentasi 4 Hari)', price: 120000 },
      { grade: 'Unfermented / Asalan', price: 95000 },
    ],
  },
  {
    name: 'Polong Vanili Planifolia Gourmet',
    code: 'VANILI-ALOR',
    basePrice: 3500000,
    fobPriceUsd: 220.0,
    moistureOpt: '20.0%',
    region: 'Alor, NTT',
    minPrice: 3200000,
    maxPrice: 3900000,
    trend: '+18.2% (Pasar US)',
    grades: [
      { grade: 'Gourmet Grade A (>18cm, Vanillin >2.2%)', price: 3800000 },
      { grade: 'Extract Grade B (14-17cm)', price: 3100000 },
      { grade: 'Cuts / Potongan', price: 2400000 },
    ],
  },
  {
    name: 'Biji Kopi Arabika Spesialisasi Gayo',
    code: 'KOPI-GAYO',
    basePrice: 145000,
    fobPriceUsd: 9.5,
    moistureOpt: '12.0%',
    region: 'Takengon, Aceh',
    minPrice: 130000,
    maxPrice: 165000,
    trend: '+9.5% (Pasar Jepang)',
    grades: [
      { grade: 'Specialty Score 86+ (Single Origin)', price: 160000 },
      { grade: 'Grade 1 DP (Double Picked)', price: 140000 },
      { grade: 'Grade 2 Commercial', price: 120000 },
    ],
  },
  {
    name: 'Cabai Katokkon Toraja',
    code: 'CABAI-TORAJA',
    basePrice: 85000,
    fobPriceUsd: 5.5,
    moistureOpt: '10.0%',
    region: 'Toraja Utara, Sulsel',
    minPrice: 75000,
    maxPrice: 98000,
    trend: '+7.8% (Domestik & F&B)',
    grades: [
      { grade: 'Super Merah Segar (Scoville >150k)', price: 95000 },
      { grade: 'Grade A Kering Terkalibrasi', price: 85000 },
      { grade: 'Kering Campur', price: 70000 },
    ],
  },
];

export default function BenchmarkToolPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [weightKg, setWeightKg] = useState(100);
  const item = BENCHMARK_ITEMS[selectedIdx];

  const estimatedTotalRupiah = item.basePrice * weightKg;
  const estimatedTotalUsd = (item.fobPriceUsd * weightKg).toFixed(2);

  return (
    <div className="bg-cream-base min-h-screen pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-b from-coffee-dark via-coffee-dark/95 to-cream-base text-cream-base pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta/20 text-terracotta text-xs font-semibold uppercase tracking-wider mb-3 border border-terracotta/30">
            <BarChart3 size={14} />
            Indeks Harga Ekspor Wajar
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream-base">
            Benchmark Harga Wajar Komoditas
          </h1>
          <p className="text-cream-base/80 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Kalkulator kisaran harga acuan ekspor pasaran transparan untuk melindungi margin petani dan memberikan transparansi harga bagi buyer internasional.
          </p>

          {/* Commodity Selector Buttons */}
          <div className="mt-6 flex flex-wrap gap-2">
            {BENCHMARK_ITEMS.map((b, i) => (
              <button
                key={b.code}
                onClick={() => setSelectedIdx(i)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedIdx === i
                    ? 'bg-terracotta text-white shadow-md'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Calculator & Breakdown Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Price Range Summary Card */}
          <div className="bg-white rounded-3xl p-6 border border-border-subtle shadow-md md:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-coffee-dark/60 mb-2">
                <span>ACUAN HARGA PASAR EKSPOR</span>
                <span className="text-emerald-600 font-extrabold">{item.trend}</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-coffee-dark mb-1">{item.name}</h2>
              <p className="text-xs text-coffee-dark/60">Asal Lahan: {item.region} • Kadar Air Optimal: {item.moistureOpt}</p>

              {/* Price Meter Visual */}
              <div className="mt-6 p-6 rounded-2xl bg-cream-base/60 border border-border-subtle">
                <div className="flex items-end justify-between mb-2">
                  <div>
                    <span className="text-xs text-coffee-dark/50 font-bold block">Harga Acuan Rata-rata</span>
                    <span className="font-serif text-3xl md:text-4xl font-extrabold text-terracotta">
                      Rp {item.basePrice.toLocaleString('id-ID')}
                      <span className="text-sm font-normal text-coffee-dark/60"> / kg</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-coffee-dark/50 font-bold block">FOB Export Rate</span>
                    <span className="font-serif text-2xl font-bold text-gold">
                      ${item.fobPriceUsd} <span className="text-xs text-coffee-dark/60">/ kg</span>
                    </span>
                  </div>
                </div>

                {/* Min-Max Range Bar */}
                <div className="mt-4 pt-4 border-t border-border-subtle flex items-center justify-between text-xs text-coffee-dark/70 font-semibold">
                  <span>Min: Rp {item.minPrice.toLocaleString('id-ID')}</span>
                  <div className="flex-1 mx-4 h-2 bg-gradient-to-r from-amber-300 via-emerald-500 to-terracotta rounded-full" />
                  <span>Max: Rp {item.maxPrice.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>

            {/* Grades Breakdown */}
            <div className="mt-6 pt-4 border-t border-border-subtle">
              <h4 className="text-xs font-bold text-coffee-dark uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Award size={14} className="text-gold" /> Hirarki Kualitas & Penilaian Mutu
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {item.grades.map((g, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-border-subtle shadow-2xs">
                    <div className="text-[11px] font-bold text-coffee-dark line-clamp-2">{g.grade}</div>
                    <div className="text-sm font-extrabold text-terracotta mt-1">
                      Rp {g.price.toLocaleString('id-ID')}/kg
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time Order Estimator Widget */}
          <div className="bg-white rounded-3xl p-6 border border-border-subtle shadow-md flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-coffee-dark mb-1">Simulasi Total Transaksi</h3>
              <p className="text-xs text-coffee-dark/60 mb-4">Hitung estimasi total nilai pesanan pasokan komoditas.</p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-coffee-dark block mb-1">Volume Pasokan (Kg):</label>
                  <input
                    type="number"
                    min="10"
                    step="50"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Math.max(1, Number(e.target.value)))}
                    className="w-full px-4 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-coffee-dark font-bold text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-terracotta/10 border border-terracotta/30 space-y-2">
                  <div className="flex justify-between text-xs text-coffee-dark/70">
                    <span>Estimasi (IDR):</span>
                    <span className="font-bold text-coffee-dark">Rp {estimatedTotalRupiah.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-xs text-coffee-dark/70">
                    <span>Estimasi (USD FOB):</span>
                    <span className="font-bold text-emerald-700">${estimatedTotalUsd} USD</span>
                  </div>
                  <div className="pt-2 border-t border-terracotta/20 flex items-center gap-1.5 text-[11px] text-terracotta font-semibold">
                    <ShieldCheck size={14} /> Terverifikasi Kontrak Flantara Escrow
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/explore"
              className="mt-6 w-full py-3 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2"
            >
              Cari Seller Komoditas Ini <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
