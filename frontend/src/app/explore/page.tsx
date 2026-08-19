'use client';

import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown, Check, ArrowUpDown, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/product/ProductCard';
import { productsApi, categoriesApi } from '@/lib/api';
import { Group, ProductStatus } from '@/types';
import type { Product, Category } from '@/types';
import { cn } from '@/lib/utils';

const categoryFilters = [
  { value: '', label: 'All Commodities', icon: '✨' },
  { value: 'biji-kakao', label: 'Cacao Beans', icon: '🍫' },
  { value: 'vanilla', label: 'Vanilla', icon: '🌿' },
  { value: 'kopi-arabika', label: 'Arabica Coffee', icon: '☕' },
  { value: 'kayu-manis', label: 'Cinnamon', icon: '🪵' },
  { value: 'pala', label: 'Nutmeg', icon: '🥜' },
  { value: 'cengkeh', label: 'Cloves', icon: '🌸' },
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
];

const groups = [
  { value: '', label: 'All Groups' },
  { value: Group.DESSERT_PARTY, label: 'Dessert Party' },
  { value: Group.SPICY_GALA, label: 'Spicy Gala' },
  { value: Group.BERRY_PICNIC, label: 'Berry Picnic' },
  { value: Group.SPICE_RUMBLING, label: 'Spice Rumbling' },
];

// ── Custom Dropdown ────────────────────────────────────────────
interface DropdownOption { value: string; label: string }
function CustomDropdown({ value, onChange, options, isActive, className }: { value: string; onChange: (v: string) => void; options: DropdownOption[]; isActive?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find(o => o.value === value) ?? options[0];
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <div ref={ref} className={cn('relative', className)}>
      <button type="button" onClick={() => setOpen(p => !p)} className={cn('flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all whitespace-nowrap', open ? 'border-terracotta bg-terracotta/5 text-terracotta shadow-sm' : isActive ? 'border-terracotta/60 bg-terracotta/5 text-terracotta font-semibold' : 'border-border-subtle bg-cream-surface text-coffee-text hover:border-coffee-dark/25 hover:bg-white')}>
        <span>{selected.label}</span>
        <ChevronDown size={14} className={cn('ml-1 transition-transform duration-200 text-coffee-text/40', open && 'rotate-180 text-terracotta')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.15 }} className="absolute left-0 top-full mt-2 z-50 min-w-full w-max bg-white rounded-2xl shadow-xl border border-coffee-dark/10 overflow-hidden">
            <div className="py-1.5">
              {options.map(opt => (
                <button key={opt.value} type="button" onClick={() => { onChange(opt.value); setOpen(false); }} className={cn('w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left', opt.value === value ? 'bg-terracotta/8 text-terracotta font-semibold' : 'text-coffee-text hover:bg-cream-surface')}>
                  <span className="flex-1">{opt.label}</span>
                  {opt.value === value && <Check size={14} className="text-terracotta flex-shrink-0" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SortDropdown({ value, onChange, className }: { value: string; onChange: (v: string) => void; className?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = sortOptions.find(o => o.value === value) ?? sortOptions[0];
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <div ref={ref} className={cn('relative', className)}>
      <button type="button" onClick={() => setOpen(p => !p)} className={cn('flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all whitespace-nowrap', open ? 'border-terracotta bg-terracotta/5 text-terracotta shadow-sm' : 'border-border-subtle bg-cream-surface text-coffee-text hover:border-coffee-dark/25 hover:bg-white')}>
        <ArrowUpDown size={14} className="text-coffee-text/40 flex-shrink-0" />
        <span>{selected.label}</span>
        <ChevronDown size={14} className={cn('ml-auto transition-transform duration-200 text-coffee-text/40', open && 'rotate-180 text-terracotta')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.15 }} className="absolute left-0 top-full mt-2 z-50 min-w-full w-max bg-white rounded-2xl shadow-xl border border-coffee-dark/10 overflow-hidden">
            <div className="py-1.5">
              {sortOptions.map(opt => (
                <button key={opt.value} type="button" onClick={() => { onChange(opt.value); setOpen(false); }} className={cn('w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left', opt.value === value ? 'bg-terracotta/8 text-terracotta font-semibold' : 'text-coffee-text hover:bg-cream-surface')}>
                  <span className="flex-1">{opt.label}</span>
                  {opt.value === value && <Check size={14} className="text-terracotta flex-shrink-0" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ExplorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      const cat = params.get('category');
      if (q) setSearchQuery(q);
      if (cat) setSelectedCategory(cat);
    }
  }, []);

  const handleCategoryChange = (val: string) => {
    setSelectedCategory(val);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (val) {
        url.searchParams.set('category', val);
      } else {
        url.searchParams.delete('category');
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const sortMap: Record<string, { sortBy: string; sortOrder: 'asc' | 'desc' }> = {
      'newest': { sortBy: 'createdAt', sortOrder: 'desc' },
      'price-asc': { sortBy: 'price', sortOrder: 'asc' },
      'price-desc': { sortBy: 'price', sortOrder: 'desc' },
    };
    const sort = sortMap[sortBy] ?? sortMap['newest'];
    const res = await productsApi.getAll({
      search: searchQuery || undefined,
      category: selectedCategory || undefined,
      group: selectedGroup || undefined,
      status: selectedStatus || undefined,
      sortBy: sort.sortBy,
      sortOrder: sort.sortOrder,
      limit: 50,
    });
    if (res.success && res.data) {
      let filtered = res.data;
      if (selectedCategory) {
        const catLower = selectedCategory.toLowerCase();
        filtered = filtered.filter((p) => {
          const catIdMatch = p.categoryId?.toLowerCase() === catLower;
          const catSlugMatch = p.category?.slug?.toLowerCase() === catLower;
          const catNameMatch = p.category?.name?.toLowerCase().includes(catLower);
          const nameMatch = p.name.toLowerCase().includes(catLower);
          const slugMatch = p.slug?.toLowerCase().includes(catLower);
          return catIdMatch || catSlugMatch || catNameMatch || nameMatch || slugMatch;
        });
      }
      if (selectedGroup) {
        filtered = filtered.filter((p) => p.category?.group === selectedGroup);
      }
      if (selectedStatus) {
        filtered = filtered.filter((p) => p.status === selectedStatus);
      }
      setProducts(filtered);
    }
    setLoading(false);
  }, [searchQuery, selectedCategory, selectedGroup, selectedStatus, sortBy]);

  useEffect(() => {
    const timer = setTimeout(fetchProducts, searchQuery ? 300 : 0);
    return () => clearTimeout(timer);
  }, [fetchProducts, searchQuery]);

  const activeFilterCount = [selectedCategory, selectedGroup, selectedStatus].filter(Boolean).length;

  const clearAllFilters = () => {
    setSearchQuery('');
    handleCategoryChange('');
    setSelectedGroup('');
    setSelectedStatus('');
  };

  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="mb-6">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-2">Explore Ingredients</h1>
        <p className="text-sm text-coffee-text/60">Discover premium single-origin commodities from across the Indonesian archipelago.</p>
      </div>

      {/* ── CATEGORY QUICK PILLS BAR ────────────────────────────────────── */}
      <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
        <div className="flex items-center gap-2 min-w-max">
          {categoryFilters.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 shadow-sm cursor-pointer',
                  isSelected
                    ? 'border-terracotta bg-terracotta text-cream-base shadow-md scale-105 font-bold'
                    : 'border-border-subtle bg-white text-coffee-text hover:border-terracotta/40 hover:bg-cream-surface'
                )}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                {isSelected && <Check size={13} className="ml-1 text-cream-base" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── SEARCH & FILTER CONTROL BAR ─────────────────────────────────── */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-text/30" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search products, flavor profile or farmers..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border-subtle bg-cream-surface text-sm text-coffee-text placeholder:text-coffee-text/35 focus:outline-none focus:border-terracotta transition-colors"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-text/30 hover:text-coffee-text">
              <X size={16} />
            </button>
          )}
        </div>
        <div className="hidden md:flex items-center gap-2">
          <CustomDropdown
            value={selectedCategory}
            onChange={handleCategoryChange}
            options={categoryFilters.map(c => ({ value: c.value, label: `${c.icon} ${c.label}` }))}
            isActive={!!selectedCategory}
          />
          <CustomDropdown value={selectedGroup} onChange={setSelectedGroup} options={groups} isActive={!!selectedGroup} />
          <CustomDropdown value={selectedStatus} onChange={setSelectedStatus} options={statusFilters} isActive={!!selectedStatus} />
          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>
        <div className="flex md:hidden gap-2">
          <button onClick={() => setMobileFilterOpen(!mobileFilterOpen)} className={cn('flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-colors', activeFilterCount > 0 ? 'border-terracotta text-terracotta bg-terracotta/5' : 'border-border-subtle text-coffee-text')}>
            <SlidersHorizontal size={16} />Filter
            {activeFilterCount > 0 && <span className="w-5 h-5 rounded-full bg-terracotta text-cream-base text-[10px] flex items-center justify-center font-bold">{activeFilterCount}</span>}
          </button>
          <SortDropdown value={sortBy} onChange={setSortBy} className="flex-1" />
        </div>
      </div>

      <AnimatePresence>
        {mobileFilterOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="md:hidden overflow-hidden mb-6">
            <div className="bg-cream-surface rounded-2xl border border-border-subtle p-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-coffee-text/50 uppercase tracking-wider mb-2">Commodity</p>
                <div className="flex flex-wrap gap-2">
                  {categoryFilters.map(c => (
                    <button
                      key={c.value}
                      onClick={() => handleCategoryChange(c.value)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5',
                        selectedCategory === c.value ? 'border-terracotta bg-terracotta text-white font-bold' : 'border-border-subtle bg-white text-coffee-text hover:border-terracotta/50'
                      )}
                    >
                      <span>{c.icon}</span>
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-coffee-text/50 uppercase tracking-wider mb-2">Group</p>
                <div className="flex flex-wrap gap-2">
                  {groups.map(g => <button key={g.value} onClick={() => setSelectedGroup(g.value)} className={cn('px-3 py-1.5 rounded-full text-xs font-medium border transition-all', selectedGroup === g.value ? 'border-terracotta bg-terracotta text-white' : 'border-border-subtle bg-white text-coffee-text hover:border-terracotta/50')}>{g.label}</button>)}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-coffee-text/50 uppercase tracking-wider mb-2">Availability</p>
                <div className="flex flex-wrap gap-2">
                  {statusFilters.map(s => <button key={s.value} onClick={() => setSelectedStatus(s.value)} className={cn('px-3 py-1.5 rounded-full text-xs font-medium border transition-all', selectedStatus === s.value ? 'border-terracotta bg-terracotta text-white' : 'border-border-subtle bg-white text-coffee-text hover:border-terracotta/50')}>{s.label}</button>)}
                </div>
              </div>
              {activeFilterCount > 0 && <button onClick={clearAllFilters} className="text-xs text-terracotta font-semibold">Clear all filters</button>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── ACTIVE FILTERS BADGES ────────────────────────────────────────── */}
      {activeFilterCount > 0 && (
        <div className="flex items-center gap-2 mb-5 flex-wrap">
          <span className="text-xs text-coffee-text/50 font-semibold">Active Filters:</span>
          {selectedCategory && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/10 text-terracotta text-xs font-bold border border-terracotta/20">
              {categoryFilters.find(c => c.value === selectedCategory)?.icon} {categoryFilters.find(c => c.value === selectedCategory)?.label}
              <button onClick={() => handleCategoryChange('')} className="hover:opacity-70 ml-0.5"><X size={11} /></button>
            </span>
          )}
          {selectedGroup && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/10 text-terracotta text-xs font-semibold border border-terracotta/20">
              {groups.find(g => g.value === selectedGroup)?.label}
              <button onClick={() => setSelectedGroup('')} className="hover:opacity-70 ml-0.5"><X size={11} /></button>
            </span>
          )}
          {selectedStatus && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/10 text-terracotta text-xs font-semibold border border-terracotta/20">
              {statusFilters.find(s => s.value === selectedStatus)?.label}
              <button onClick={() => setSelectedStatus('')} className="hover:opacity-70 ml-0.5"><X size={11} /></button>
            </span>
          )}
          <button onClick={clearAllFilters} className="text-xs text-coffee-text/50 hover:text-terracotta font-medium underline ml-1">
            Clear All Filters
          </button>
        </div>
      )}

      <p className="text-xs text-coffee-text/40 mb-5">{loading ? 'Loading...' : `${products.length} ingredient${products.length !== 1 ? 's' : ''} found`}</p>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => <div key={i} className="h-72 rounded-xl bg-coffee-dark/5 animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.04 }}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-4xl mb-4">🌿</span>
          <h3 className="font-serif text-xl text-coffee-dark mb-2">No ingredients found</h3>
          <p className="text-sm text-coffee-text/60 max-w-sm mb-4">Try adjusting your filters or search for a different flavor profile.</p>
          <button onClick={clearAllFilters} className="text-sm font-medium text-terracotta hover:text-cta-primary transition-colors">Clear all filters</button>
        </div>
      )}
    </div>
  );
}

