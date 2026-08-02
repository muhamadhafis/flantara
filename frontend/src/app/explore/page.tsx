'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown, Check, ArrowUpDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/product/ProductCard';
import { mockProducts } from '@/lib/mock/data';
import { Group, ProductStatus } from '@/types';
import { cn } from '@/lib/utils';

// ── Filter / Sort Data ─────────────────────────────────────────
const groups = [
  { value: '', label: 'All Categories' },
  { value: Group.DESSERT_PARTY, label: 'Dessert Party' },
  { value: Group.SPICY_GALA, label: 'Spicy Gala' },
  { value: Group.BERRY_PICNIC, label: 'Berry Picnic' },
  { value: Group.SPICE_RUMBLING, label: 'Spice Rumbling' },
];

const statusFilters = [
  { value: '', label: 'All Status' },
  { value: ProductStatus.AVAILABLE, label: 'Available Now' },
  { value: ProductStatus.PRE_ORDER, label: 'Pre-Order' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'popular', label: 'Most Popular' },
];

// ── Custom Dropdown Component ──────────────────────────────────
interface DropdownOption {
  value: string;
  label: string;
}

interface CustomDropdownProps {
  value: string;
  onChange: (val: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  isActive?: boolean;
  className?: string;
}

function CustomDropdown({ value, onChange, options, isActive, className }: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  // Close on outside click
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
    <div ref={ref} className={cn('relative', className)}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={cn(
          'flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 whitespace-nowrap',
          open
            ? 'border-terracotta bg-terracotta/5 text-terracotta shadow-sm'
            : isActive
            ? 'border-terracotta/60 bg-terracotta/5 text-terracotta'
            : 'border-border-subtle bg-cream-surface text-coffee-text hover:border-coffee-dark/25 hover:bg-white'
        )}
      >
        <span>{selected.label}</span>
        <ChevronDown
          size={14}
          className={cn(
            'ml-1 transition-transform duration-200 text-coffee-text/40',
            open && 'rotate-180 text-terracotta'
          )}
        />
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute left-0 top-full mt-2 z-50 min-w-full w-max bg-white rounded-2xl shadow-xl border border-coffee-dark/10 overflow-hidden"
          >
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
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left',
                      isSelected
                        ? 'bg-terracotta/8 text-terracotta font-semibold'
                        : 'text-coffee-text hover:bg-cream-surface'
                    )}
                  >
                    {opt.icon && (
                      <span className="text-base w-5 text-center leading-none flex-shrink-0">
                        {opt.icon}
                      </span>
                    )}
                    <span className="flex-1">{opt.label}</span>
                    {isSelected && (
                      <Check size={14} className="text-terracotta flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Sort Dropdown (no icon, with ArrowUpDown prefix) ───────────
function SortDropdown({ value, onChange, className }: {
  value: string;
  onChange: (val: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = sortOptions.find((o) => o.value === value) ?? sortOptions[0];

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
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={cn(
          'flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 whitespace-nowrap',
          open
            ? 'border-terracotta bg-terracotta/5 text-terracotta shadow-sm'
            : 'border-border-subtle bg-cream-surface text-coffee-text hover:border-coffee-dark/25 hover:bg-white'
        )}
      >
        <ArrowUpDown size={14} className="text-coffee-text/40 flex-shrink-0" />
        <span>{selected.label}</span>
        <ChevronDown
          size={14}
          className={cn(
            'ml-auto transition-transform duration-200 text-coffee-text/40',
            open && 'rotate-180 text-terracotta'
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute left-0 top-full mt-2 z-50 min-w-full w-max bg-white rounded-2xl shadow-xl border border-coffee-dark/10 overflow-hidden"
          >
            <div className="py-1.5">
              {sortOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left',
                      isSelected
                        ? 'bg-terracotta/8 text-terracotta font-semibold'
                        : 'text-coffee-text hover:bg-cream-surface'
                    )}
                  >
                    <span className="flex-1">{opt.label}</span>
                    {isSelected && (
                      <Check size={14} className="text-terracotta flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────
export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...mockProducts];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.farmer.location.toLowerCase().includes(q)
      );
    }

    if (selectedGroup) {
      result = result.filter((p) => p.category.group === selectedGroup);
    }

    if (selectedStatus) {
      result = result.filter((p) => p.status === selectedStatus);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'popular':
        result.sort((a, b) => (b._count?.views || 0) - (a._count?.views || 0));
        break;
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [searchQuery, selectedGroup, selectedStatus, sortBy]);

  const activeFilterCount = [selectedGroup, selectedStatus].filter(Boolean).length;

  return (
    <div className="editorial-container py-8 md:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-2">
          Explore Ingredients
        </h1>
        <p className="text-sm text-coffee-text/60">
          Discover premium single-origin commodities from across the Indonesian archipelago.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-text/30" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products or farmers..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border-subtle bg-cream-surface text-sm text-coffee-text placeholder:text-coffee-text/35 focus:outline-none focus:border-terracotta transition-colors"
            aria-label="Search products"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-text/30 hover:text-coffee-text"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Desktop Custom Dropdowns */}
        <div className="hidden md:flex items-center gap-2">
          <CustomDropdown
            value={selectedGroup}
            onChange={setSelectedGroup}
            options={groups}
            isActive={!!selectedGroup}
          />
          <CustomDropdown
            value={selectedStatus}
            onChange={setSelectedStatus}
            options={statusFilters}
            isActive={!!selectedStatus}
          />
          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>

        {/* Mobile Filter button + Sort dropdown */}
        <div className="flex md:hidden gap-2">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-colors',
              activeFilterCount > 0
                ? 'border-terracotta text-terracotta bg-terracotta/5'
                : 'border-border-subtle text-coffee-text'
            )}
          >
            <SlidersHorizontal size={16} />
            Filter
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-terracotta text-cream-base text-[10px] flex items-center justify-center font-bold">
                {activeFilterCount}
              </span>
            )}
          </button>
          <SortDropdown value={sortBy} onChange={setSortBy} className="flex-1" />
        </div>
      </div>

      {/* Mobile Filter Panel — uses custom dropdowns too */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden mb-6"
          >
            <div className="bg-cream-surface rounded-2xl border border-border-subtle p-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-coffee-text/50 uppercase tracking-wider mb-2">
                  Category
                </p>
                <div className="flex flex-wrap gap-2">
                  {groups.map((g) => (
                    <button
                      key={g.value}
                      onClick={() => setSelectedGroup(g.value)}
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                        selectedGroup === g.value
                          ? 'border-terracotta bg-terracotta text-white'
                          : 'border-border-subtle bg-white text-coffee-text hover:border-terracotta/50'
                      )}
                    >
                      <span>{g.icon}</span>
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-coffee-text/50 uppercase tracking-wider mb-2">
                  Availability
                </p>
                <div className="flex flex-wrap gap-2">
                  {statusFilters.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => setSelectedStatus(s.value)}
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                        selectedStatus === s.value
                          ? 'border-terracotta bg-terracotta text-white'
                          : 'border-border-subtle bg-white text-coffee-text hover:border-terracotta/50'
                      )}
                    >
                      <span>{s.icon}</span>
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {activeFilterCount > 0 && (
                <button
                  onClick={() => { setSelectedGroup(''); setSelectedStatus(''); }}
                  className="text-xs text-terracotta font-semibold hover:text-cta-primary transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active filter chips */}
      {activeFilterCount > 0 && (
        <div className="hidden md:flex items-center gap-2 mb-5 flex-wrap">
          <span className="text-xs text-coffee-text/40 font-medium">Active:</span>
          {selectedGroup && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/10 text-terracotta text-xs font-semibold border border-terracotta/20">
              {groups.find((g) => g.value === selectedGroup)?.icon}{' '}
              {groups.find((g) => g.value === selectedGroup)?.label}
              <button onClick={() => setSelectedGroup('')} className="hover:opacity-70 ml-0.5">
                <X size={11} />
              </button>
            </span>
          )}
          {selectedStatus && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/10 text-terracotta text-xs font-semibold border border-terracotta/20">
              {statusFilters.find((s) => s.value === selectedStatus)?.icon}{' '}
              {statusFilters.find((s) => s.value === selectedStatus)?.label}
              <button onClick={() => setSelectedStatus('')} className="hover:opacity-70 ml-0.5">
                <X size={11} />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Results count */}
      <p className="text-xs text-coffee-text/40 mb-5">
        {filteredProducts.length} ingredient{filteredProducts.length !== 1 ? 's' : ''} found
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-4xl mb-4">🌿</span>
          <h3 className="font-serif text-xl text-coffee-dark mb-2">No ingredients found</h3>
          <p className="text-sm text-coffee-text/60 max-w-sm mb-4">
            Try adjusting your filters or search for a different flavor profile.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedGroup(''); setSelectedStatus(''); }}
            className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
