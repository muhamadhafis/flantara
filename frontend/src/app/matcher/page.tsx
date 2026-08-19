'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, ArrowRight, MapPin, RotateCcw, Upload, FileText, X,
  AlertCircle, CheckCircle, ShoppingBag, Loader2,
  ChevronDown, ChevronUp, Leaf, Star, Package,
  ShoppingCart, CalendarDays, UtensilsCrossed, ArrowLeft
} from 'lucide-react';

type MatcherState = 'idle' | 'loading' | 'results';
type InputMode = 'text' | 'file';

interface Commodity {
  name: string; variety: string; why: string;
  suggested_origin: string; flavor_notes: string[];
  urgency: 'AVAILABLE_NOW' | 'PRE_ORDER' | 'SEASONAL';
  harvest_status: string; searchKeyword: string; realProducts: any[];
}
interface MenuEntry {
  id: string; name: string; category: string; emoji: string;
  description: string; required_ingredients?: string[]; recommended_commodities: Commodity[];
}
interface MatcherResult {
  document_title: string;
  document_context: string;
  detected_menus: MenuEntry[];
}

const loadingSteps = [
  'Memindai dokumen & mengidentifikasi menu...',
  'Menganalisis profil rasa tiap hidangan...',
  'Mencocokkan komoditas premium Indonesia...',
  'Menghubungkan ke katalog petani terverifikasi...',
];

// ── Product Card Component ───────────────────────────────────────
function ProductCard({ product, i }: { product: any; i: number }) {
  const price = typeof product.price === 'string' ? parseFloat(product.price) : (product.price ?? 0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.07 }}
      className="bg-cream-base rounded-2xl p-4 border border-border-subtle hover:border-terracotta/40 transition-all shadow-sm"
    >
      <div className="flex gap-3 mb-3">
        {product.images?.[0] && (
          <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-coffee-dark/5 relative">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-serif font-bold text-sm text-coffee-dark leading-snug mb-0.5">{product.name}</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            <MapPin size={11} className="text-terracotta" />
            <span className="text-xs font-medium text-terracotta">{product.farmer?.location}</span>
            {product.farmer?.isVerified && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-200 flex items-center gap-0.5">
                <CheckCircle size={9} /> Terverifikasi
              </span>
            )}
          </div>
        </div>
        {product.farmer?.rating && (
          <div className="flex items-center gap-1 flex-shrink-0 bg-gold/10 px-2 py-1 rounded-lg border border-gold/20 h-fit">
            <Star size={12} className="text-gold fill-gold" />
            <span className="text-xs font-bold text-coffee-dark">{product.farmer.rating}</span>
          </div>
        )}
      </div>

      {/* Farmer Info */}
      <div className="flex items-center gap-2 p-2.5 rounded-xl mb-3 bg-cream-surface border border-border-subtle">
        <div className="w-6 h-6 rounded-lg bg-terracotta/10 flex items-center justify-center flex-shrink-0">
          <Leaf size={12} className="text-terracotta" />
        </div>
        <p className="text-xs font-semibold text-coffee-dark flex-1 min-w-0 truncate">
          {product.farmer?.farmName ?? product.farmer?.user?.name ?? 'Petani Terverifikasi'}
        </p>
      </div>

      {/* Price & Actions */}
      <div className="flex items-center justify-between pt-1 border-t border-border-subtle">
        <div>
          <p className="text-[10px] text-coffee-text/50">Mulai dari</p>
          <p className="font-bold text-sm text-coffee-dark leading-tight">
            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)}
            <span className="text-[10px] font-normal text-coffee-text/50 ml-0.5">/{product.unit}</span>
          </p>
        </div>
        <div className="flex gap-2">
          {product.status === 'PRE_ORDER' ? (
            <Link
              href={`/products/${product.slug || product.id}`}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300 hover:bg-amber-200 transition-all"
            >
              <CalendarDays size={12} /> Pre-Order
            </Link>
          ) : (
            <Link
              href={`/products/${product.slug || product.id}`}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-terracotta text-white hover:bg-terracotta/90 transition-all shadow-sm"
            >
              <ShoppingCart size={12} /> Pesan
            </Link>
          )}
          <Link
            href={`/products/${product.slug || product.id}`}
            className="px-3 py-1.5 rounded-xl text-xs font-medium bg-cream-surface border border-border-subtle text-coffee-dark hover:border-terracotta transition-all"
          >
            Detail
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

// ── Commodity Accordion ──────────────────────────────────────────
function CommodityAccordion({ commodity, index }: { commodity: Commodity; index: number }) {
  const [open, setOpen] = useState(false);
  const statusMap = {
    AVAILABLE_NOW: { text: 'Panen Sekarang', bg: 'bg-green-100 text-green-700 border-green-200' },
    PRE_ORDER:     { text: 'Pre-Order Panen', bg: 'bg-amber-100 text-amber-800 border-amber-300' },
    SEASONAL:      { text: 'Musiman', bg: 'bg-blue-100 text-blue-700 border-blue-200' },
  };
  const s = statusMap[commodity.urgency] ?? statusMap.AVAILABLE_NOW;

  return (
    <div className={`rounded-2xl overflow-hidden border transition-all ${open ? 'border-terracotta bg-cream-surface shadow-md' : 'border-border-subtle bg-cream-surface hover:border-terracotta/40'}`}>
      <button onClick={() => setOpen(!open)} className="w-full text-left p-4 flex items-start gap-3">
        {/* Score */}
        <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex flex-col items-center justify-center flex-shrink-0">
          <span className="text-xs font-serif font-bold text-coffee-dark">{Math.max(78, 98 - index * 5)}%</span>
          <span className="text-[8px] uppercase font-bold text-terracotta">Match</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <p className="font-serif font-bold text-base text-coffee-dark leading-tight">{commodity.name}</p>
            {commodity.variety && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold/15 text-coffee-dark border border-gold/30">
                {commodity.variety}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 mb-1">
            <MapPin size={11} className="text-terracotta" />
            <span className="text-xs font-semibold text-terracotta">{commodity.suggested_origin}</span>
          </div>
          <p className="text-xs text-coffee-text/70 line-clamp-1 leading-relaxed">{commodity.why}</p>
        </div>

        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${s.bg}`}>
            {commodity.harvest_status}
          </span>
          <div className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all ${open ? 'bg-terracotta text-white' : 'bg-cream-base border border-border-subtle text-coffee-dark'}`}>
            {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
        </div>
      </button>

      {/* Flavor notes */}
      {!open && commodity.flavor_notes?.length > 0 && (
        <div className="px-4 pb-3 flex flex-wrap gap-1.5">
          {commodity.flavor_notes?.slice(0, 4).map(note => (
            <span key={note} className="text-[10px] px-2.5 py-0.5 rounded-full bg-cream-base text-coffee-text/70 border border-border-subtle font-medium">
              {note}
            </span>
          ))}
        </div>
      )}

      {/* Expanded Details & Product Catalog */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border-subtle"
          >
            <div className="p-4 space-y-4 bg-cream-base/50">
              {/* Why explanation */}
              <div className="p-3.5 rounded-xl bg-gold/10 border-l-4 border-gold text-xs text-coffee-dark italic leading-relaxed">
                <span className="font-bold not-italic block mb-0.5">Alasan Al-Matcher:</span>
                {commodity.why}
              </div>

              {/* Flavor pills */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-coffee-text/50 mb-1.5">Profil Rasa Sensorik:</p>
                <div className="flex flex-wrap gap-1.5">
                  {commodity.flavor_notes?.map(note => (
                    <span key={note} className="text-xs px-3 py-1 rounded-full font-medium bg-terracotta/10 text-terracotta border border-terracotta/20">
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Products in Catalog */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-coffee-text/60 mb-2 flex items-center gap-1.5">
                  <Package size={14} className="text-terracotta" /> Produk Terkait di Katalog ({commodity.realProducts?.length ?? 0})
                </p>
                {commodity.realProducts?.length > 0 ? (
                  <div className="space-y-3">
                    {commodity.realProducts.map((p: any, pi: number) => (
                      <ProductCard key={p.id} product={p} i={pi} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 bg-cream-surface rounded-xl border border-border-subtle">
                    <p className="text-xs text-coffee-text/60">Komoditas ini dapat di-request langsung ke Petani Terverifikasi.</p>
                  </div>
                )}
              </div>

              <Link
                href={`/explore?search=${encodeURIComponent(commodity.searchKeyword || commodity.name)}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-bold bg-coffee-dark text-cream-base hover:bg-coffee-dark/90 transition-all shadow-sm"
              >
                <ShoppingBag size={14} /> Cari Semua Komoditas {commodity.name} di Jelajah →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Menu Card ────────────────────────────────────────────────────
function MenuCard({ menu, isActive, onClick }: { menu: MenuEntry; isActive: boolean; onClick: () => void }) {
  return (
    <motion.button
      layout onClick={onClick}
      className={`w-full text-left rounded-2xl border transition-all duration-200 overflow-hidden ${
        isActive
          ? 'bg-cream-surface border-terracotta ring-2 ring-terracotta/20 shadow-md'
          : 'bg-cream-surface border-border-subtle hover:border-terracotta/40'
      }`}
    >
      <div className="p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-terracotta/10 border border-terracotta/20 flex items-center justify-center text-xl flex-shrink-0">
          {menu.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-serif font-bold text-base text-coffee-dark leading-snug">
            {menu.name}
          </p>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-coffee-dark/5 text-coffee-dark border border-coffee-dark/10">
              {menu.category}
            </span>
            <span className="text-xs font-semibold text-terracotta">
              {menu.recommended_commodities?.length ?? 0} Bahan Baku
            </span>
          </div>
        </div>
        <div className="flex-shrink-0">
          <div className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
            isActive ? 'bg-terracotta text-white' : 'bg-cream-base border border-border-subtle text-coffee-dark'
          }`}>
            {isActive ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
        </div>
      </div>
    </motion.button>
  );
}

// ── Main Page Component ──────────────────────────────────────────
export default function MatcherPage() {
  const [state, setState] = useState<MatcherState>('idle');
  const [query, setQuery] = useState('');
  const [inputMode, setInputMode] = useState<InputMode>('text');
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<MatcherResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile(file);
    setExtractedText('');
    setExtractError(null);
    setIsExtracting(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/ai/parse-pdf', { method: 'POST', body: fd });
      const json = await res.json();
      if (json.success) {
        setExtractedText(json.text || '');
      } else {
        setExtractError(json.message || 'Gagal membaca PDF. Silakan masukkan deskripsi manual.');
      }
    } catch {
      setExtractError('Error memproses file PDF.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSubmit = async () => {
    const hasInput = inputMode === 'text' ? query.trim() : (extractedText || query.trim());
    if (!hasInput) return;
    setState('loading');
    setLoadingStep(0);
    setError(null);
    setResult(null);
    setActiveMenuId(null);
    
    const interval = setInterval(() => setLoadingStep(s => Math.min(s + 1, loadingSteps.length - 1)), 750);
    try {
      const res = await fetch('/api/ai/matcher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: query, pdfText: extractedText || undefined }),
      });
      const json = await res.json();
      clearInterval(interval);
      if (json.success) {
        setResult(json.data);
        if (json.data?.detected_menus?.[0]) setActiveMenuId(json.data.detected_menus[0].id);
      } else {
        setError(json.message ?? 'Terjadi kesalahan pada AI Matcher.');
      }
    } catch {
      clearInterval(interval);
      setError('Koneksi ke AI Matcher gagal.');
    }
    await new Promise(r => setTimeout(r, 300));
    setState('results');
  };

  const handleReset = () => {
    setState('idle');
    setQuery('');
    setLoadingStep(0);
    setResult(null);
    setError(null);
    setUploadedFile(null);
    setExtractedText('');
    setExtractError(null);
    setActiveMenuId(null);
  };

  const activeMenu = result?.detected_menus.find(m => m.id === activeMenuId) ?? null;

  return (
    <div className="editorial-container py-8 md:py-12 pb-24">
      {/* Back navigation */}
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-coffee-text/60 hover:text-terracotta transition-colors">
          <ArrowLeft size={16} /> Kembali ke Beranda
        </Link>
      </div>

      <AnimatePresence mode="wait">
        {/* ─── IDLE STATE ─── */}
        {state === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/30 mb-4">
                <Sparkles size={14} className="text-gold" />
                <span className="text-xs font-bold tracking-widest uppercase text-coffee-dark">
                  AI Menu-to-Ingredient Matcher
                </span>
              </div>
              <h1 className="font-serif text-3xl md:text-5xl font-bold text-coffee-dark tracking-tight leading-tight mb-3">
                Cocokkan Menu Kuliner dengan Komoditas Single-Origin
              </h1>
              <p className="text-xs md:text-sm text-coffee-text/70 max-w-xl mx-auto leading-relaxed">
                Ketik deskripsi resep atau upload dokumen menu PDF — AI kami akan menganalisis tiap hidangan dan merekomendasikan komoditas kakao, vanili, kopi, serta rempah dari petani terverifikasi.
              </p>
            </div>

            {/* Input Mode Selector */}
            <div className="flex gap-2 p-1.5 bg-cream-surface rounded-2xl border border-border-subtle w-fit mx-auto mb-6 shadow-sm">
              {[{ id: 'text', label: '✏️ Input Deskripsi Teks' }, { id: 'file', label: '📄 Upload Resep / Menu PDF' }].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setInputMode(tab.id as InputMode)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    inputMode === tab.id
                      ? 'bg-coffee-dark text-cream-base shadow-sm'
                      : 'text-coffee-text/70 hover:text-coffee-dark'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Mode 1: Text Input */}
            {inputMode === 'text' && (
              <div className="bg-cream-surface p-5 rounded-3xl border border-border-subtle shadow-md mb-6 space-y-4">
                <textarea
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Contoh: Vanilla panna cotta dengan coulis markisa segar, dark chocolate tart 70% Berau, serta kopi arabika Toraja pour over..."
                  className="w-full h-44 p-4 rounded-2xl text-sm leading-relaxed bg-cream-base border border-border-subtle text-coffee-dark resize-none focus:outline-none focus:border-terracotta transition-colors"
                />
              </div>
            )}

            {/* Mode 2: File Upload */}
            {inputMode === 'file' && (
              <div className="bg-cream-surface p-6 rounded-3xl border border-border-subtle shadow-md mb-6 space-y-4">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                    uploadedFile
                      ? 'border-green-400 bg-green-50/50'
                      : 'border-border-medium hover:border-terracotta/50 bg-cream-base'
                  }`}
                >
                  <input ref={fileInputRef} type="file" accept=".pdf,.txt" onChange={handleFileUpload} className="hidden" />
                  {isExtracting ? (
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 size={32} className="text-terracotta animate-spin" />
                      <p className="text-xs font-semibold text-coffee-dark">Mengekstrak Teks dari Dokumen PDF...</p>
                    </div>
                  ) : uploadedFile ? (
                    <div className="flex flex-col items-center gap-2">
                      <FileText size={32} className="text-green-600" />
                      <p className="font-bold text-sm text-coffee-dark">{uploadedFile.name}</p>
                      <p className="text-xs font-medium text-green-700">
                        {extractedText ? `✓ ${extractedText.split(/\s+/).length} kata berhasil diekstrak` : extractError}
                      </p>
                      <button
                        onClick={e => { e.stopPropagation(); setUploadedFile(null); setExtractedText(''); }}
                        className="text-xs text-red-500 hover:underline flex items-center gap-1 mt-2"
                      >
                        <X size={12} /> Hapus File
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <Upload size={32} className="text-terracotta/80" />
                      <div>
                        <p className="text-sm font-bold text-coffee-dark">Klik atau Drag & Drop Dokumen PDF</p>
                        <p className="text-xs text-coffee-text/60 mt-1">Daftar Menu Restoran, Lembar Resep, atau Spec Sheet (PDF/TXT)</p>
                      </div>
                    </div>
                  )}
                </div>

                {extractedText && (
                  <div className="p-4 rounded-xl bg-cream-base border border-border-subtle">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-coffee-text/50 mb-1">Preview Teks Terekstrak:</p>
                    <p className="text-xs text-coffee-dark leading-relaxed line-clamp-3">{extractedText}</p>
                  </div>
                )}

                <textarea
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Catatan atau preferensi bahan tambahan (opsional)..."
                  className="w-full h-20 p-3.5 rounded-xl text-xs bg-cream-base border border-border-subtle text-coffee-dark resize-none focus:outline-none focus:border-terracotta"
                />
              </div>
            )}

            {/* Submit Action */}
            <button
              onClick={handleSubmit}
              disabled={inputMode === 'text' ? !query.trim() : (!extractedText && !query.trim()) || isExtracting}
              className="w-full py-4 rounded-2xl font-bold text-sm bg-cta-primary text-cream-base hover:bg-cta-primary-hover transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Sparkles size={18} /> Analisis Menu & Cocokkan Bahan Baku AI
            </button>

            {/* Sample Queries */}
            <div className="mt-8 text-center">
              <p className="text-xs text-coffee-text/50 font-medium mb-3">Coba Contoh Resep Popular:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  'Vanilla panna cotta, dark chocolate tart 70%, passionfruit mousse',
                  'Kopi arabika pour over dengan aroma floral dan kayu manis Kerinci',
                  'Menu fine dining 5 course berbasis rempah eksotis Indonesia',
                ].map(sample => (
                  <button
                    key={sample}
                    onClick={() => { setQuery(sample); setInputMode('text'); }}
                    className="text-xs px-3.5 py-1.5 rounded-full border border-border-medium bg-cream-surface text-coffee-text/80 hover:border-terracotta hover:text-terracotta transition-all shadow-sm"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ─── LOADING STATE ─── */}
        {state === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-md mx-auto py-24 text-center space-y-8"
          >
            <div className="w-16 h-16 rounded-full border-4 border-gold border-t-transparent animate-spin mx-auto" />
            <div className="space-y-4 text-left bg-cream-surface p-6 rounded-3xl border border-border-subtle shadow-md">
              <h3 className="font-serif font-bold text-base text-coffee-dark mb-2 text-center">Memproses AI Matcher...</h3>
              {loadingSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    i < loadingStep
                      ? 'bg-green-100 text-green-600 border border-green-300'
                      : i === loadingStep
                      ? 'bg-terracotta/20 text-terracotta border border-terracotta animate-pulse'
                      : 'bg-cream-base border border-border-subtle text-coffee-text/30'
                  }`}>
                    {i < loadingStep ? <CheckCircle size={14} /> : <span className="text-xs font-bold">{i + 1}</span>}
                  </div>
                  <span className={`text-xs font-medium ${i <= loadingStep ? 'text-coffee-dark' : 'text-coffee-text/40'}`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ─── RESULTS STATE ─── */}
        {state === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-5xl mx-auto space-y-6"
          >
            {/* Header Result Summary */}
            <div className="flex items-center justify-between flex-wrap gap-4 bg-cream-surface p-6 rounded-3xl border border-border-subtle shadow-md">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-terracotta uppercase tracking-wider flex items-center gap-1">
                    <Sparkles size={14} className="text-gold" /> Hasil Analisis AI Matcher
                  </span>
                  {uploadedFile && (
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-gold/15 text-coffee-dark border border-gold/30">
                      File: {uploadedFile.name}
                    </span>
                  )}
                </div>
                {result?.document_title && (
                  <h2 className="font-serif text-2xl font-bold text-coffee-dark">{result.document_title}</h2>
                )}
                {result?.document_context && (
                  <p className="text-xs text-coffee-text/70 mt-1 max-w-2xl">{result.document_context}</p>
                )}
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl border border-border-medium bg-cream-base text-coffee-dark hover:border-terracotta transition-all shadow-sm"
              >
                <RotateCcw size={14} /> Cari / Upload Ulang
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700 flex items-center gap-2">
                <AlertCircle size={18} /> {error}
              </div>
            )}

            {result && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* LEFT: Menu List (5 Cols) */}
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-coffee-text/60 flex items-center gap-1.5">
                    <UtensilsCrossed size={14} className="text-terracotta" />
                    {result.detected_menus.length} Menu Terdeteksi AI
                  </p>
                  <div className="space-y-3">
                    {result.detected_menus.map(menu => (
                      <MenuCard
                        key={menu.id}
                        menu={menu}
                        isActive={activeMenuId === menu.id}
                        onClick={() => setActiveMenuId(activeMenuId === menu.id ? null : menu.id)}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-coffee-text/50 text-center pt-2">
                    💡 Klik salah satu menu di atas untuk melihat rekomendasi bahan baku petani.
                  </p>
                </div>

                {/* RIGHT: Active Menu Detail (7 Cols) */}
                <div className="lg:col-span-7">
                  <AnimatePresence mode="wait">
                    {activeMenu ? (
                      <motion.div
                        key={activeMenu.id}
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6"
                      >
                        {/* Menu Active Card */}
                        <div className="bg-cream-surface rounded-3xl p-6 border border-border-subtle shadow-md space-y-4">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl p-2 rounded-2xl bg-terracotta/10 border border-terracotta/20">{activeMenu.emoji}</span>
                            <div>
                              <h3 className="font-serif text-2xl font-bold text-coffee-dark">{activeMenu.name}</h3>
                              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-coffee-dark/5 text-coffee-dark border border-coffee-dark/10">
                                {activeMenu.category}
                              </span>
                            </div>
                          </div>

                          {activeMenu.description && (
                            <p className="text-xs md:text-sm text-coffee-text/80 leading-relaxed bg-cream-base p-3.5 rounded-xl border border-border-subtle">
                              {activeMenu.description}
                            </p>
                          )}

                          {activeMenu.required_ingredients && activeMenu.required_ingredients.length > 0 && (
                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider text-coffee-text/50 mb-2 flex items-center gap-1">
                                <Package size={13} className="text-terracotta" /> Bahan Baku Utama Resep:
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {activeMenu.required_ingredients.map((ing, idx) => (
                                  <span key={idx} className="text-xs font-medium px-2.5 py-1 rounded-lg bg-cream-base text-coffee-dark border border-border-subtle">
                                    {ing}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Commodities List */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-coffee-text/60">
                            {activeMenu.recommended_commodities?.length} Rekomendasi Komoditas Single-Origin
                          </h4>
                          <div className="space-y-3">
                            {activeMenu.recommended_commodities?.map((commodity, i) => (
                              <CommodityAccordion key={i} commodity={commodity} index={i} />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="bg-cream-surface rounded-3xl p-12 border border-dashed border-border-medium text-center space-y-3">
                        <UtensilsCrossed size={36} className="mx-auto text-coffee-text/30" />
                        <h4 className="font-serif text-lg font-bold text-coffee-dark">Pilih Menu untuk Melihat Bahan</h4>
                        <p className="text-xs text-coffee-text/60 max-w-xs mx-auto">
                          Klik salah satu kartu menu terdeteksi di sebelah kiri untuk melihat rekomendasi komoditas petani.
                        </p>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
