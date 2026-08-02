'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, ChevronDown, Check } from 'lucide-react';
import { FarmerCard } from '@/components/farmer/FarmerCard';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { mockFarmers } from '@/lib/mock/data';

interface DropdownOption {
  value: string;
  label: string;
}

function LocationDropdown({
  value,
  onChange,
  options,
  className,
}: {
  value: string;
  onChange: (val: string) => void;
  options: DropdownOption[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className={className}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-border-medium bg-white text-sm font-medium text-coffee-dark hover:border-coffee-dark/25 hover:bg-cream-surface transition-colors duration-150 w-full justify-between"
      >
        <span>{selected.label}</span>
        <ChevronDown
          size={18}
          className={`transition-transform duration-200 ${open ? 'rotate-180 text-terracotta' : 'text-coffee-text/40'}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 z-50 min-w-full w-full bg-white rounded-2xl shadow-xl border border-coffee-dark/10 overflow-hidden">
          <div className="py-1.5">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-left transition-colors ${
                    isSelected ? 'bg-terracotta/8 text-terracotta font-semibold' : 'text-coffee-text hover:bg-cream-surface'
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && <Check size={14} className="text-terracotta" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function FarmersDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const locations = useMemo(() => {
    const locs = mockFarmers.map((f) => f.location);
    return ['', ...Array.from(new Set(locs))];
  }, []);

  const filteredFarmers = useMemo(() => {
    return mockFarmers.filter((f) => {
      const matchesSearch =
        f.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.farmName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.bio?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLocation = !selectedLocation || f.location === selectedLocation;
      return matchesSearch && matchesLocation;
    });
  }, [searchQuery, selectedLocation]);

  return (
    <div>
      {/* ── HERO HEADER ─────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-amber-50/30 via-white to-white pt-8 pb-4">
        <div className="editorial-container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-terracotta/10 border border-terracotta/20 mb-3">
              <Sparkles size={14} className="text-terracotta" />
              <span className="text-xs font-bold text-terracotta tracking-wider uppercase">
                Farmer Direct Sourcing
              </span>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-coffee-dark mb-3 leading-tight">
              Meet the Hands Behind the Harvest
            </h1>
            <p className="text-base md:text-lg text-coffee-text/80 leading-relaxed mb-4">
              Discover verified single-origin farmers across Indonesia. From cacao growers in
              Sulawesi to vanilla artisans in East Java, connect directly with the guardians
              of Nusantara&apos;s terroir.
            </p>
          </div>
        </div>
      </section>

      {/* ── DIRECTORY CONTENT ───────────────────────────────── */}
      <div className="editorial-container pb-12">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 relative">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-text/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search farmer name, farm, or commodity..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border-medium bg-white text-sm text-coffee-dark placeholder:text-coffee-text/40 focus:outline-none focus:border-terracotta shadow-sm"
              aria-label="Search farmers"
            />
          </div>

          <div className="w-full md:w-64 relative">
            <LocationDropdown
              value={selectedLocation}
              onChange={setSelectedLocation}
              options={locations.map((loc) => ({
                value: loc,
                label: loc || 'All Locations',
              }))}
              className="w-full"
            />
          </div>
        </div>

        {/* Results Info */}
        <p className="text-xs text-coffee-text/50 mb-6 font-medium">
          Showing {filteredFarmers.length} verified Indonesian farmer{filteredFarmers.length !== 1 ? 's' : ''}
        </p>

        {/* Farmers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredFarmers.map((farmer, i) => (
            <motion.div
              key={farmer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <FarmerCard farmer={farmer} />
            </motion.div>
          ))}
        </div>

        {filteredFarmers.length === 0 && (
          <div className="text-center py-16">
            <span className="text-4xl mb-3 block">👨‍🌾</span>
            <h3 className="font-serif text-xl text-coffee-dark mb-1">No farmers found</h3>
            <p className="text-sm text-coffee-text/60">
              Try adjusting your search criteria or location filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
