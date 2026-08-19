'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ArrowRight, TrendingUp, Sparkles, Filter, PackageCheck, Layers, Compass, Search, ShieldCheck } from 'lucide-react';
import { categoriesApi } from '@/lib/api';
import type { Category } from '@/types';

// Preset fallback data for rich immediate visual display
const PRESET_COMMODITIES = [
  {
    id: 'cat-cacao',
    name: 'Kakao Trinitario & Criollo',
    slug: 'kakao',
    group: 'Kakao & Cokelat',
    icon: '🍫',
    image: '/images/samples/cacao-berau.png',
    region: 'Berau, Kalimantan Timur',
    harvestStatus: 'Panen Raya',
    priceTrend: '↑ +12.4%',
    priceIdr: 'Rp 125,000 / kg',
    priceUsd: '$8.20 USD / kg',
    desc: 'Biji kakao artisan single-origin dengan profil rasa fruity & nutty yang sangat dicari pembuat cokelat bean-to-bar Eropa.',
    count: 14,
  },
  {
    id: 'cat-vanilla',
    name: 'Vanili Gourmet Planifolia',
    slug: 'vanili',
    group: 'Rempah & Bahan Tambahan',
    icon: '🌿',
    image: '/images/samples/vanilla-alor.png',
    region: 'Alor, Nusa Tenggara Timur',
    harvestStatus: 'Pengeringan Solardome',
    priceTrend: '↑ +18.2%',
    priceIdr: 'Rp 3,500,000 / kg',
    priceUsd: '$220.00 USD / kg',
    desc: 'Polong vanili mutu ekspor grade A dengan kadar vanillin tinggi (>2.1%) dan kelembaban terkalibrasi presisi.',
    count: 8,
  },
  {
    id: 'cat-coffee',
    name: 'Kopi Arabika Gayo & Flores',
    slug: 'kopi',
    group: 'Kopi & Teh',
    icon: '☕',
    image: '/images/products/coffee-1.jpg',
    region: 'Takengon, Aceh & Bajawa, NTT',
    harvestStatus: 'Panen Musiman',
    priceTrend: '↑ +9.5%',
    priceIdr: 'Rp 145,000 / kg',
    priceUsd: '$9.50 USD / kg',
    desc: 'Kopi spesialisasi Indonesia dengan skor cupping 86+, aroma spicy-floral, serta keasaman murni khas dataran tinggi.',
    count: 22,
  },
  {
    id: 'cat-chili',
    name: 'Cabai Katokkon Toraja',
    slug: 'cabai',
    group: 'Cabai & Bumbu Pedas',
    icon: '🌶️',
    image: '/images/samples/chili-toraja.png',
    region: 'Toraja Utara, Sulawesi Selatan',
    harvestStatus: 'Stok Terbatas',
    priceTrend: '↑ +7.8%',
    priceIdr: 'Rp 85,000 / kg',
    priceUsd: '$5.50 USD / kg',
    desc: 'Cabai paprika aromatis dengan rasa pedas menggigit (scoville tinggi) & ketahanan simpan alami untuk industri saus premium.',
    count: 6,
  },
  {
    id: 'cat-cinnamon',
    name: 'Kayu Manis Korintje A',
    slug: 'kayu-manis',
    group: 'Rempah & Bahan Tambahan',
    icon: '🪵',
    image: '/images/products/cinnamon-1.jpg',
    region: 'Kerinci, Jambi',
    harvestStatus: 'Panen Aktif',
    priceTrend: '→ Stabil',
    priceIdr: 'Rp 95,000 / kg',
    priceUsd: '$6.20 USD / kg',
    desc: 'Kulit kayu manis kualitas ekspor dengan kadar minyak atsiri pekat untuk pasar F&B Amerika Serikat dan Eropa.',
    count: 10,
  },
  {
    id: 'cat-mangosteen',
    name: 'Manggis Wanayasa Premium',
    slug: 'manggis',
    group: 'Buah Tropis Ekspor',
    icon: '🥭',
    image: '/images/collections/summer-fest.png',
    region: 'Purwakarta, Jawa Barat',
    harvestStatus: 'Pre-Order Buka',
    priceTrend: '↑ +11.0%',
    priceIdr: 'Rp 45,000 / kg',
    priceUsd: '$3.00 USD / kg',
    desc: 'Ratu buah tropis dengan kulit bebas getah kuning & daging buah super manis yang memenuhi standar karantina Tiongkok.',
    count: 12,
  },
];

const FILTER_GROUPS = ['Semua', 'Kakao & Cokelat', 'Kopi & Teh', 'Rempah & Bahan Tambahan', 'Cabai & Bumbu Pedas', 'Buah Tropis Ekspor'];

export default function KomoditasPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedGroup, setSelectedGroup] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const res = await categoriesApi.getAll();
        if (res.success && res.data && res.data.length > 0) {
          setCategories(res.data);
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredPresets = PRESET_COMMODITIES.filter((item) => {
    const matchesGroup = selectedGroup === 'Semua' || item.group === selectedGroup;
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  return (
    <div className="bg-cream-base min-h-screen pb-24">
      {/* Light Editorial Header Banner (Uniform with other pages) */}
      <div className="pt-8 pb-10 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta/10 border border-terracotta/20 text-terracotta text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles size={14} />
              Direktori Komoditas Ekspor Flantara
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-coffee-dark leading-tight">
              Katalog Komoditas Unggulan Nusantara
            </h1>
            <p className="text-coffee-dark/70 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
              Jelajahi komoditas hasil panen petani teruji Flantara dengan jaminan kepastian asal lahan (*traceability*), profil rasa murni, dan sertifikasi ekspor global.
            </p>

            {/* Light Search Bar */}
            <div className="mt-5 relative max-w-xl">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-dark/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari komoditas (misal: Kakao, Vanili, Arabika Gayo, Toraja)..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white text-coffee-dark placeholder:text-coffee-dark/40 font-medium text-sm border border-border-subtle focus:outline-none focus:border-terracotta shadow-xs transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-coffee-dark/50 hover:text-coffee-dark px-2 py-1 bg-cream-surface rounded-md"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white font-bold text-xs sm:text-sm transition-all shadow-sm"
            >
              <Compass size={18} />
              Jelajah Katalog Produk
            </Link>
            <Link
              href="/matcher"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-cream-surface text-coffee-dark font-bold text-xs sm:text-sm border border-border-subtle transition-all shadow-xs"
            >
              <Sparkles size={18} className="text-gold" />
              AI Matcher
            </Link>
          </div>
        </div>

        {/* Light Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border-subtle">
          <div className="bg-white rounded-2xl p-4 border border-border-subtle shadow-xs">
            <div className="flex items-center gap-2 text-gold text-xs font-semibold mb-1">
              <Layers size={14} /> Total Varietas
            </div>
            <p className="font-serif text-2xl font-bold text-coffee-dark">25+ Varietas</p>
            <p className="text-[11px] text-coffee-dark/60 mt-0.5">Kopi, Kakao, Vanili, & Rempah</p>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-border-subtle shadow-xs">
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-semibold mb-1">
              <TrendingUp size={14} /> Tren Permintaan
            </div>
            <p className="font-serif text-2xl font-bold text-coffee-dark">↑ +14.8% YoY</p>
            <p className="text-[11px] text-coffee-dark/60 mt-0.5">Permintaan pasar internasional</p>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-border-subtle shadow-xs">
            <div className="flex items-center gap-2 text-gold text-xs font-semibold mb-1">
              <PackageCheck size={14} /> Kepatuhan Mutu
            </div>
            <p className="font-serif text-2xl font-bold text-coffee-dark">Grade A Ekspor</p>
            <p className="text-[11px] text-coffee-dark/60 mt-0.5">Phytosanitary & Organic EU</p>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-border-subtle shadow-xs">
            <div className="flex items-center gap-2 text-terracotta text-xs font-semibold mb-1">
              <MapPin size={14} /> Cakupan Lahan
            </div>
            <p className="font-serif text-2xl font-bold text-coffee-dark">12 Wilayah</p>
            <p className="text-[11px] text-coffee-dark/60 mt-0.5">Sumatra s/d Papua</p>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Category Group Filter Bar */}
        <div className="bg-white rounded-2xl p-3 shadow-xs border border-border-subtle mb-8 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-coffee-dark/60 border-r border-border-subtle shrink-0">
            <Filter size={14} /> Grup Komoditas:
          </div>
          {FILTER_GROUPS.map((group) => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedGroup === group
                  ? 'bg-terracotta text-white shadow-xs'
                  : 'bg-cream-surface text-coffee-dark/70 hover:bg-cream-base hover:text-coffee-dark'
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Commodity Showcase Grid */}
        {filteredPresets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPresets.map((item) => (
              <Link
                key={item.id}
                href={`/explore?category=${item.slug}`}
                className="group bg-white rounded-3xl border border-border-subtle overflow-hidden hover:shadow-card hover:border-terracotta/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Container */}
                <div>
                  <div className="relative h-60 overflow-hidden bg-coffee-dark/5">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/85 via-coffee-dark/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-coffee-dark shadow-xs">
                        {item.icon} {item.group}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-600/90 text-white shadow-xs">
                        {item.harvestStatus}
                      </span>
                    </div>

                    {/* Bottom Region & Price Trend */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-white font-medium bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                        <MapPin size={13} className="text-gold" />
                        {item.region}
                      </div>
                      <span className="text-xs font-bold text-emerald-400 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        {item.priceTrend}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-coffee-dark group-hover:text-terracotta transition-colors mb-1.5">
                      {item.name}
                    </h3>
                    <p className="text-xs text-coffee-dark/70 leading-relaxed line-clamp-3 mb-4">
                      {item.desc}
                    </p>

                    {/* Price Range Box */}
                    <div className="p-3.5 rounded-2xl bg-cream-base/70 border border-border-subtle flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-coffee-dark/50 font-bold uppercase block">Harga Pasaran Acuan</span>
                        <span className="text-sm font-extrabold text-terracotta">{item.priceIdr}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-coffee-dark/50 font-bold uppercase block">FOB Export Rate</span>
                        <span className="text-xs font-bold text-gold">{item.priceUsd}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-border-subtle/50 mt-2">
                  <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck size={14} /> Terverifikasi Traceability
                  </div>
                  <span className="text-xs font-bold text-terracotta flex items-center gap-1 group-hover:gap-2 transition-all">
                    Jelajah Katalog <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-border-subtle">
            <p className="text-base font-bold text-coffee-dark">Tidak ada komoditas yang cocok dengan pencarian "{searchQuery}".</p>
            <p className="text-xs text-coffee-dark/60 mt-1">Coba gunakan kata kunci lain seperti Kakao, Vanili, Kopi, atau Cabai.</p>
          </div>
        )}

        {/* Live Database Categories Grid Section */}
        {categories.length > 0 && (
          <div className="mt-16 bg-white rounded-3xl p-6 sm:p-8 border border-border-subtle shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-coffee-dark">
                  Seluruh Kategori Komoditas Real-Time ({categories.length})
                </h2>
                <p className="text-xs text-coffee-dark/60 mt-1">
                  Sinkronisasi inventaris komoditas real-time langsung dari database Flantara
                </p>
              </div>
              <Link
                href="/explore"
                className="text-xs font-bold text-terracotta hover:underline flex items-center gap-1 shrink-0"
              >
                Lihat Semua Katalog <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/explore?category=${cat.slug}`}
                  className="p-3.5 rounded-2xl bg-cream-surface hover:bg-gold/10 border border-border-subtle hover:border-terracotta/40 transition-all text-center group"
                >
                  <div className="text-2xl mb-1.5">{cat.icon || '🌿'}</div>
                  <h4 className="font-bold text-xs text-coffee-dark group-hover:text-terracotta transition-colors line-clamp-1">
                    {cat.name}
                  </h4>
                  <p className="text-[10px] text-coffee-dark/50 capitalize mt-0.5">
                    {cat.group ? cat.group.toLowerCase().replace('_', ' ') : 'Komoditas'}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
