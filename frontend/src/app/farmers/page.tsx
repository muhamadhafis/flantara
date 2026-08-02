'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, MapPin, ChevronDown, Check } from 'lucide-react';
import { FarmerCard } from '@/components/farmer/FarmerCard';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { farmersApi } from '@/lib/api';
import type { Farmer } from '@/types';

export default function FarmersDirectoryPage() {
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [locations, setLocations] = useState<string[]>([]);
  const [isLocationOpen, setIsLocationOpen] = useState(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as Element).closest('#location-dropdown')) {
        setIsLocationOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const fetchFarmers = useCallback(async () => {
    setLoading(true);
    const res = await farmersApi.getAll({
      search: searchQuery || undefined,
      location: selectedLocation || undefined,
      limit: 9, // 3x3 grid
    });
    if (res.success && res.data) {
      setFarmers(res.data);
      // Build unique locations from response
      const locs = Array.from(new Set(res.data.map((f) => f.location)));
      setLocations(locs);
    }
    setLoading(false);
  }, [searchQuery, selectedLocation]);

  useEffect(() => {
    const timer = setTimeout(fetchFarmers, searchQuery ? 400 : 0);
    return () => clearTimeout(timer);
  }, [fetchFarmers, searchQuery]);

  return (
    <div>
      {/* ── HERO HEADER ─────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-amber-50/30 via-white to-white pt-8 pb-4">
        <div className="editorial-container">
          <div className="max-w-3xl">

            <h1 className="font-serif text-3xl md:text-5xl font-bold text-coffee-dark mb-3 leading-tight">
              Meet the Hands Behind the Harvest
            </h1>
            <p className="text-base md:text-lg text-coffee-text/80 leading-relaxed mb-4">
              Discover verified single-origin farmers across Indonesia. From cacao growers in Sulawesi
              to vanilla artisans in East Java, connect directly with the guardians of Nusantara&apos;s terroir.
            </p>
          </div>
        </div>
      </section>

      <div className="editorial-container pb-12">
        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-text/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search farmer name, farm, or commodity..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border-medium bg-white text-sm text-coffee-dark placeholder:text-coffee-text/40 focus:outline-none focus:border-terracotta shadow-sm"
            />
          </div>
          <div className="w-full md:w-72 relative" id="location-dropdown">
            <button
              onClick={() => setIsLocationOpen(!isLocationOpen)}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-border-medium bg-white text-sm text-coffee-dark focus:outline-none focus:border-terracotta shadow-sm hover:border-terracotta/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-coffee-text/50" />
                <span className="font-medium">
                  {selectedLocation ? selectedLocation : 'All Locations'}
                </span>
              </div>
              <ChevronDown 
                size={16} 
                className={`text-coffee-text/50 transition-transform duration-200 ${isLocationOpen ? 'rotate-180' : ''}`} 
              />
            </button>

            {/* Dropdown Menu */}
            {isLocationOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-border-subtle shadow-card z-50 overflow-hidden"
              >
                <div className="max-h-64 overflow-y-auto py-1 custom-scrollbar">
                  <button
                    onClick={() => {
                      setSelectedLocation('');
                      setIsLocationOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-cream-surface ${
                      selectedLocation === '' ? 'text-terracotta font-semibold bg-terracotta/5' : 'text-coffee-dark'
                    }`}
                  >
                    <span>All Locations</span>
                    {selectedLocation === '' && <Check size={16} />}
                  </button>
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setSelectedLocation(loc);
                        setIsLocationOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-cream-surface ${
                        selectedLocation === loc ? 'text-terracotta font-semibold bg-terracotta/5' : 'text-coffee-dark'
                      }`}
                    >
                      <span>{loc}</span>
                      {selectedLocation === loc && <Check size={16} />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>

        <p className="text-xs text-coffee-text/50 mb-6 font-medium">
          {loading ? 'Loading...' : `Showing ${farmers.length} verified Indonesian farmer${farmers.length !== 1 ? 's' : ''}`}
        </p>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-48 rounded-xl bg-coffee-dark/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {farmers.map((farmer, i) => (
              <motion.div
                key={farmer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <FarmerCard farmer={farmer} />
              </motion.div>
            ))}
          </div>
        )}

        {!loading && farmers.length === 0 && (
          <div className="text-center py-16">
            <span className="text-4xl mb-3 block">👨‍🌾</span>
            <h3 className="font-serif text-xl text-coffee-dark mb-1">No farmers found</h3>
            <p className="text-sm text-coffee-text/60">Try adjusting your search or location filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
