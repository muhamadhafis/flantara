'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, ArrowRight, MapPin, RotateCcw, Upload, FileText, X,
  AlertCircle, CheckCircle, ShoppingBag, Loader2,
  ChevronDown, ChevronUp, Leaf, Star, Package,
  ShoppingCart, CalendarDays, UtensilsCrossed
} from 'lucide-react';

// ────────────── Dark Chocolate Palette ──────────────────────────
const C = {
  bgMain:  '#1C0E07',
  bgCard:  '#241209',
  bgCard2: '#2E1710',
  border:  '#4A2510',
  borderHi:'rgba(196,98,45,0.55)',
  accent:  '#C4622D',
  accentHi:'#D97A45',
  gold:    '#D4A853',
  cream:   '#F5E6D8',
  dim:     'rgba(245,230,216,0.45)',
  faint:   'rgba(245,230,216,0.22)',
};

type MatcherState = 'idle' | 'loading' | 'results';
type InputMode = 'text' | 'file';

interface Commodity {
  name: string; variety: string; why: string;
  suggested_origin: string; flavor_notes: string[];
  urgency: 'AVAILABLE_NOW'|'PRE_ORDER'|'SEASONAL';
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
  'Menghubungkan ke katalog petani...',
];

// ── Product Card ─────────────────────────────────────────────────
function ProductCard({ product, i }: { product: any; i: number }) {
  const price = typeof product.price === 'string' ? parseFloat(product.price) : (product.price ?? 0);
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
      className="rounded-2xl p-4 border transition-all"
      style={{ background: C.bgMain, borderColor: C.border }}
    >
      <div className="flex gap-3 mb-3">
        {product.images?.[0] && (
          <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-[#2A1508]">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm leading-snug mb-0.5" style={{ color: C.cream }}>{product.name}</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            <MapPin size={10} style={{ color: C.accent }} />
            <span className="text-[10px] font-medium" style={{ color: C.accent }}>{product.farmer?.location}</span>
            {product.farmer?.isVerified && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5"
                style={{ background: '#0d2e1a', color: '#4ade80', border: '1px solid #14532d' }}>
                <CheckCircle size={9} /> Verified
              </span>
            )}
          </div>
        </div>
        {product.farmer?.rating && (
          <div className="flex items-center gap-0.5 flex-shrink-0">
            <Star size={11} style={{ color: C.gold, fill: C.gold }} />
            <span className="text-xs font-black" style={{ color: C.gold }}>{product.farmer.rating}</span>
          </div>
        )}
      </div>

      {/* Farmer mini */}
      <div className="flex items-center gap-2 p-2.5 rounded-xl mb-3"
        style={{ background: C.bgCard2, border: `1px solid ${C.border}` }}>
        <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(196,98,45,0.12)', border: `1px solid rgba(196,98,45,0.25)` }}>
          <Leaf size={11} style={{ color: C.accent }} />
        </div>
        <p className="text-[11px] font-semibold flex-1 min-w-0 truncate" style={{ color: C.cream }}>
          {product.farmer?.farmName ?? product.farmer?.user?.name ?? 'Petani Terverifikasi'}
        </p>
      </div>

      {/* Price + actions */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px]" style={{ color: C.faint }}>Mulai dari</p>
          <p className="font-black text-base leading-tight" style={{ color: C.cream }}>
            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)}
            <span className="text-[10px] font-normal ml-1" style={{ color: C.faint }}>/{product.unit}</span>
          </p>
        </div>
        <div className="flex gap-2">
          {product.status === 'PRE_ORDER' ? (
            <Link href={`/pre-order/${product.id}`}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all"
              style={{ background: 'rgba(202,138,4,0.15)', border: '1px solid rgba(202,138,4,0.4)', color: '#FCD34D' }}>
              <CalendarDays size={10} /> Pre-Order
            </Link>
          ) : (
            <Link href={`/checkout?productId=${product.id}`}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all"
              style={{ background: 'rgba(196,98,45,0.2)', border: `1px solid rgba(196,98,45,0.5)`, color: C.accentHi }}>
              <ShoppingCart size={10} /> Checkout
            </Link>
          )}
          <Link href={`/products/${product.slug || product.id}`}
            className="px-3 py-1.5 rounded-xl text-[11px] transition-all"
            style={{ background: C.bgCard2, border: `1px solid ${C.border}`, color: C.dim }}>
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
    AVAILABLE_NOW: { dot: '#4ade80', text: '#4ade80', bg: 'rgba(20,83,45,0.35)', border: 'rgba(22,101,52,0.6)' },
    PRE_ORDER:     { dot: '#FCD34D', text: '#FCD34D', bg: 'rgba(113,63,18,0.35)', border: 'rgba(161,98,7,0.6)' },
    SEASONAL:      { dot: '#60A5FA', text: '#60A5FA', bg: 'rgba(30,58,138,0.35)', border: 'rgba(37,99,235,0.5)' },
  };
  const s = statusMap[commodity.urgency] ?? statusMap.AVAILABLE_NOW;

  return (
    <div className="rounded-2xl overflow-hidden border transition-all"
      style={{ borderColor: open ? C.accent + '60' : C.border, background: C.bgCard2 }}>
      <button onClick={() => setOpen(!open)} className="w-full text-left p-4 flex items-center gap-3">
        {/* Score */}
        <div className="w-10 h-10 rounded-xl flex flex-col items-center justify-center flex-shrink-0"
          style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
          <span className="text-sm font-black leading-none" style={{ color: C.accent }}>{Math.max(74, 98 - index * 6)}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <p className="font-serif font-bold text-base leading-tight" style={{ color: C.cream }}>{commodity.name}</p>
            {commodity.variety && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                style={{ background: 'rgba(212,168,83,0.12)', color: C.gold, border: `1px solid rgba(212,168,83,0.25)` }}>
                {commodity.variety}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={9} style={{ color: C.accent }} />
            <span className="text-[10px] font-semibold" style={{ color: C.accent }}>{commodity.suggested_origin}</span>
          </div>
          <p className="text-[11px] mt-1 line-clamp-1" style={{ color: C.dim }}>{commodity.why}</p>
        </div>

        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"
            style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: s.dot }} />
            {commodity.harvest_status}
          </span>
          <div className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: open ? C.accent : 'transparent', border: `1px solid ${open ? C.accent : C.border}`, color: open ? '#fff' : C.faint }}>
            {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </div>
        </div>
      </button>

      {/* Flavor notes */}
      {!open && (
        <div className="px-4 pb-3 flex flex-wrap gap-1.5">
          {commodity.flavor_notes?.slice(0, 4).map(note => (
            <span key={note} className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(245,230,216,0.05)', color: C.faint, border: `1px solid rgba(245,230,216,0.1)` }}>
              {note}
            </span>
          ))}
        </div>
      )}

      {/* Expanded: products */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
            <div className="px-4 pb-4 space-y-2.5" style={{ borderTop: `1px solid ${C.border}`, paddingTop: '1rem' }}>
              {/* Why explanation */}
              <p className="text-xs leading-relaxed italic p-3 rounded-xl"
                style={{ background: C.bgCard, color: C.dim, borderLeft: `2px solid ${C.accent}` }}>
                {commodity.why}
              </p>
              {/* Flavor pills */}
              <div className="flex flex-wrap gap-1.5">
                {commodity.flavor_notes?.map(note => (
                  <span key={note} className="text-[11px] px-2.5 py-1 rounded-full font-medium"
                    style={{ background: 'rgba(196,98,45,0.1)', color: C.accentHi, border: `1px solid rgba(196,98,45,0.25)` }}>
                    {note}
                  </span>
                ))}
              </div>
              {/* Products */}
              {commodity.realProducts?.length > 0 ? (
                <>
                  <p className="text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 mt-1"
                    style={{ color: C.faint }}>
                    <Package size={11} /> Produk di Katalog ({commodity.realProducts.length})
                  </p>
                  {commodity.realProducts.map((p: any, pi: number) => <ProductCard key={p.id} product={p} i={pi} />)}
                </>
              ) : (
                <p className="text-xs text-center py-3" style={{ color: C.faint }}>Produk belum tersedia di katalog.</p>
              )}
              <Link href={`/explore?search=${encodeURIComponent(commodity.searchKeyword)}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-semibold transition-all"
                style={{ background: C.bgCard, border: `1px solid ${C.border}`, color: C.dim }}>
                <ShoppingBag size={12} /> Cari semua produk {commodity.name} →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Menu Card (clickable, expands commodities) ───────────────────
function MenuCard({ menu, isActive, onClick }: { menu: MenuEntry; isActive: boolean; onClick: () => void }) {
  return (
    <motion.button
      layout onClick={onClick}
      className="w-full text-left rounded-2xl border transition-all duration-200 overflow-hidden"
      style={{
        background: isActive ? C.bgCard2 : C.bgCard,
        borderColor: isActive ? C.accent + '80' : C.border,
        boxShadow: isActive ? `0 0 20px rgba(196,98,45,0.15)` : 'none',
      }}
    >
      <div className="p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: 'rgba(196,98,45,0.1)', border: `1px solid rgba(196,98,45,0.2)` }}>
          {menu.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-serif font-bold text-sm leading-snug" style={{ color: isActive ? C.cream : 'rgba(245,230,216,0.8)' }}>
            {menu.name}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
            <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
              style={{ background: 'rgba(245,230,216,0.06)', color: C.faint, border: `1px solid rgba(245,230,216,0.1)` }}>
              {menu.category}
            </span>
            <span className="text-[10px]" style={{ color: C.faint }}>
              {menu.recommended_commodities?.length ?? 0} bahan
            </span>
          </div>
        </div>
        <div className="flex-shrink-0">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center transition-all"
            style={{ background: isActive ? C.accent : 'transparent', border: `1px solid ${isActive ? C.accent : C.border}`, color: isActive ? '#fff' : C.faint }}>
            {isActive ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </div>
        </div>
      </div>
    </motion.button>
  );
}

// ── Main Page ────────────────────────────────────────────────────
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
    setUploadedFile(file); setExtractedText(''); setExtractError(null); setIsExtracting(true);
    try {
      const fd = new FormData(); fd.append('file', file);
      const res = await fetch('/api/ai/parse-pdf', { method: 'POST', body: fd });
      const json = await res.json();
      if (json.success) {
        setExtractedText(json.text || '');
      } else {
        setExtractError(json.message || 'Gagal membaca PDF. Coba input teks manual.');
      }
    } catch { setExtractError('Error memproses file.'); }
    finally { setIsExtracting(false); }
  };

  const handleSubmit = async () => {
    const hasInput = inputMode === 'text' ? query.trim() : (extractedText || query.trim());
    if (!hasInput) return;
    setState('loading'); setLoadingStep(0); setError(null); setResult(null); setActiveMenuId(null);
    const interval = setInterval(() => setLoadingStep(s => Math.min(s + 1, loadingSteps.length - 1)), 800);
    try {
      const res = await fetch('/api/ai/matcher', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: query, pdfText: extractedText || undefined }),
      });
      const json = await res.json();
      clearInterval(interval);
      if (json.success) {
        setResult(json.data);
        // Auto-open first menu
        if (json.data?.detected_menus?.[0]) setActiveMenuId(json.data.detected_menus[0].id);
      } else setError(json.message ?? 'Terjadi kesalahan.');
    } catch { clearInterval(interval); setError('Koneksi gagal.'); }
    await new Promise(r => setTimeout(r, 350));
    setState('results');
  };

  const handleReset = () => {
    setState('idle'); setQuery(''); setLoadingStep(0); setResult(null);
    setError(null); setUploadedFile(null); setExtractedText(''); setExtractError(null); setActiveMenuId(null);
  };

  const activeMenu = result?.detected_menus.find(m => m.id === activeMenuId) ?? null;

  return (
    <div className="min-h-screen" style={{ background: C.bgMain }}>
      <AnimatePresence mode="wait">

        {/* ─── IDLE ─── */}
        {state === 'idle' && (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto px-4 pt-12 pb-20">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{ background: 'rgba(196,98,45,0.1)', border: `1px solid rgba(196,98,45,0.25)` }}>
                <Sparkles size={13} style={{ color: C.accent }} />
                <span className="text-xs font-black tracking-widest uppercase" style={{ color: C.accent }}>
                  AI-Powered • Groq Llama 3 70B
                </span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-black mb-3 leading-tight" style={{ color: C.cream }}>
                Menu-to-Ingredient<br />
                <span style={{ color: C.accent }}>Matcher</span>
              </h1>
              <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: C.dim }}>
                Upload resep PDF atau ketik deskripsi menu — AI mendeteksi setiap hidangan, lalu tiap menu bisa diklik untuk melihat rekomendasi bahan baku premium & produk petani.
              </p>
            </div>

            {/* Toggle */}
            <div className="flex p-1.5 rounded-2xl border w-fit mx-auto mb-6"
              style={{ background: C.bgCard, borderColor: C.border }}>
              {[{ id: 'text', label: '✏️ Input Teks' }, { id: 'file', label: '📄 Upload PDF' }].map(tab => (
                <button key={tab.id} onClick={() => setInputMode(tab.id as InputMode)}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
                  style={inputMode === tab.id
                    ? { background: C.accent, color: '#fff', boxShadow: `0 4px 20px rgba(196,98,45,0.3)` }
                    : { color: C.dim }}>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Text */}
            {inputMode === 'text' && (
              <textarea value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Contoh: Vanilla panna cotta dengan coulis markisa, dark chocolate tart, lemon posset..."
                className="w-full h-44 p-5 rounded-2xl text-sm leading-relaxed resize-none mb-5 focus:outline-none transition-all"
                style={{ background: C.bgCard, border: `1px solid ${C.border}`, color: C.cream, outline: 'none' }}
                onFocus={e => (e.target.style.borderColor = C.accent + '70')}
                onBlur={e => (e.target.style.borderColor = C.border)} />
            )}

            {/* File */}
            {inputMode === 'file' && (
              <div className="space-y-4 mb-5">
                <div onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all"
                  style={{ borderColor: uploadedFile ? C.accent : C.border, background: uploadedFile ? 'rgba(196,98,45,0.05)' : C.bgCard }}>
                  <input ref={fileInputRef} type="file" accept=".pdf,.txt" onChange={handleFileUpload} className="hidden" />
                  {isExtracting ? (
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 size={28} style={{ color: C.accent }} className="animate-spin" />
                      <p className="text-sm" style={{ color: C.dim }}>Mengekstrak teks dari PDF...</p>
                    </div>
                  ) : uploadedFile ? (
                    <div className="flex flex-col items-center gap-3">
                      <FileText size={28} style={{ color: C.accent }} />
                      <p className="font-bold text-sm" style={{ color: C.cream }}>{uploadedFile.name}</p>
                      <p className="text-xs" style={{ color: extractedText ? '#4ade80' : '#f87171' }}>
                        {extractedText ? `✓ ${extractedText.split(/\s+/).length} kata berhasil diekstrak` : extractError}
                      </p>
                      <button onClick={e => { e.stopPropagation(); setUploadedFile(null); setExtractedText(''); }}
                        className="text-xs flex items-center gap-1" style={{ color: C.accent }}>
                        <X size={11} /> Hapus file
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <Upload size={28} style={{ color: C.faint }} />
                      <div>
                        <p className="text-sm font-semibold" style={{ color: 'rgba(245,230,216,0.6)' }}>Klik atau drag & drop</p>
                        <p className="text-xs mt-1" style={{ color: C.faint }}>PDF, TXT — Menu, Resep, Spec Sheet</p>
                      </div>
                    </div>
                  )}
                </div>
                {extractedText && (
                  <div className="p-4 rounded-xl" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                    <p className="text-[10px] font-black uppercase tracking-wider mb-1.5" style={{ color: C.faint }}>Preview Teks:</p>
                    <p className="text-xs leading-relaxed line-clamp-3" style={{ color: C.dim }}>{extractedText}</p>
                  </div>
                )}
                <textarea value={query} onChange={e => setQuery(e.target.value)}
                  placeholder="Catatan tambahan (opsional)..."
                  className="w-full h-14 p-4 rounded-xl text-sm resize-none focus:outline-none"
                  style={{ background: C.bgCard, border: `1px solid ${C.border}`, color: C.cream }} />
              </div>
            )}

            <button onClick={handleSubmit}
              disabled={inputMode === 'text' ? !query.trim() : (!extractedText && !query.trim()) || isExtracting}
              className="w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ background: C.accent, color: '#fff', boxShadow: '0 8px 30px rgba(196,98,45,0.25)' }}>
              <Sparkles size={16} /> Analisis Menu & Temukan Bahan
            </button>

            <div className="mt-8 text-center">
              <p className="text-xs mb-3" style={{ color: C.faint }}>Coba contoh:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  'Vanilla panna cotta, dark chocolate tart, passionfruit mousse',
                  'Kopi arabika pour over dengan kayu manis dan sedikit vanili',
                  'Menu fine dining 5 course dengan bahan lokal Indonesia',
                ].map(s => (
                  <button key={s} onClick={() => { setQuery(s); setInputMode('text'); }}
                    className="text-xs px-3 py-1.5 rounded-full border transition-all"
                    style={{ borderColor: C.border, color: C.faint }}
                    onMouseEnter={e => { (e.currentTarget).style.borderColor = C.accent + '60'; (e.currentTarget).style.color = C.accent; }}
                    onMouseLeave={e => { (e.currentTarget).style.borderColor = C.border; (e.currentTarget).style.color = C.faint; }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ─── LOADING ─── */}
        {state === 'loading' && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="max-w-sm mx-auto px-4 py-32 text-center">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
              className="w-14 h-14 mx-auto mb-10 rounded-full border-2"
              style={{ borderColor: 'rgba(196,98,45,0.15)', borderTopColor: C.accent }} />
            <div className="space-y-4 text-left">
              {loadingSteps.map((step, i) => (
                <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: i <= loadingStep ? 1 : 0.18 }}
                  className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={i < loadingStep
                      ? { background: 'rgba(20,83,45,0.5)', border: '1px solid #166534' }
                      : i === loadingStep
                        ? { background: 'rgba(196,98,45,0.15)', border: `1px solid ${C.accent}` }
                        : { border: `1px solid rgba(245,230,216,0.1)` }}>
                    {i < loadingStep ? <CheckCircle size={11} style={{ color: '#4ade80' }} /> :
                      i === loadingStep ? <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: C.accent }} /> : null}
                  </div>
                  <span className="text-sm" style={{ color: i <= loadingStep ? C.cream : C.faint }}>{step}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ─── RESULTS ─── */}
        {state === 'results' && (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="max-w-5xl mx-auto px-4 py-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <p className="text-xs mb-1 flex items-center gap-2" style={{ color: C.faint }}>
                  <Sparkles size={12} style={{ color: C.accent }} /> Hasil Analisis AI
                  {uploadedFile && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{ background: 'rgba(196,98,45,0.12)', color: C.accent, border: `1px solid rgba(196,98,45,0.25)` }}>
                      PDF: {uploadedFile.name}
                    </span>
                  )}
                </p>
                {result?.document_title && (
                  <h2 className="font-serif text-2xl font-black" style={{ color: C.cream }}>{result.document_title}</h2>
                )}
                {result?.document_context && (
                  <p className="text-xs mt-0.5" style={{ color: C.dim }}>{result.document_context}</p>
                )}
              </div>
              <button onClick={handleReset} className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border transition-all"
                style={{ borderColor: C.border, color: C.dim }}
                onMouseEnter={e => { (e.currentTarget).style.color = C.cream; (e.currentTarget).style.borderColor = C.border; }}
                onMouseLeave={e => { (e.currentTarget).style.color = C.dim; }}>
                <RotateCcw size={12} /> Cari Ulang
              </button>
            </div>

            {error && (
              <div className="flex items-start gap-3 p-4 rounded-2xl text-sm mb-6"
                style={{ background: 'rgba(127,29,29,0.25)', border: '1px solid rgba(127,29,29,0.5)', color: '#FCA5A5' }}>
                <AlertCircle size={16} className="flex-shrink-0 mt-0.5" /> {error}
              </div>
            )}

            {result && (
              <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
                {/* LEFT — Menu List */}
                <div>
                  <p className="text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-1.5"
                    style={{ color: C.faint }}>
                    <UtensilsCrossed size={11} />
                    {result.detected_menus.length} Menu Terdeteksi
                  </p>
                  <div className="space-y-2">
                    {result.detected_menus.map(menu => (
                      <MenuCard
                        key={menu.id} menu={menu}
                        isActive={activeMenuId === menu.id}
                        onClick={() => setActiveMenuId(activeMenuId === menu.id ? null : menu.id)}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] mt-3 text-center" style={{ color: C.faint }}>
                    ↑ Klik menu untuk melihat rekomendasi bahan
                  </p>
                </div>

                {/* RIGHT — Active Menu Detail */}
                <AnimatePresence mode="wait">
                  {activeMenu ? (
                    <motion.div key={activeMenu.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.22 }}>
                      {/* Menu Header */}
                      <div className="rounded-2xl p-5 mb-5" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl">{activeMenu.emoji}</span>
                          <div>
                            <p className="font-serif font-black text-xl" style={{ color: C.cream }}>{activeMenu.name}</p>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                              style={{ background: 'rgba(245,230,216,0.07)', color: C.faint, border: `1px solid rgba(245,230,216,0.12)` }}>
                              {activeMenu.category}
                            </span>
                          </div>
                        </div>
                        {activeMenu.description && (
                          <p className="text-sm leading-relaxed" style={{ color: C.dim }}>{activeMenu.description}</p>
                        )}
                        
                        {activeMenu.required_ingredients && activeMenu.required_ingredients.length > 0 && (
                          <div className="mt-4 p-3 rounded-xl" style={{ background: 'rgba(245,230,216,0.03)', border: `1px solid rgba(245,230,216,0.08)` }}>
                            <p className="text-xs font-bold mb-2 flex items-center gap-1.5" style={{ color: C.cream }}>
                              <Package size={12} style={{ color: C.accent }} /> Bahan Baku Utama
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {activeMenu.required_ingredients.map((ing, idx) => (
                                <span key={idx} className="text-[10px] px-2 py-1 rounded-md" style={{ background: C.bgMain, border: `1px solid ${C.border}`, color: C.dim }}>
                                  {ing}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Commodities for this menu */}
                      <p className="text-xs font-black uppercase tracking-widest mb-3"
                        style={{ color: C.faint }}>
                        {activeMenu.recommended_commodities?.length} Rekomendasi Bahan Baku
                      </p>
                      <div className="space-y-3">
                        {activeMenu.recommended_commodities?.map((commodity, i) => (
                          <CommodityAccordion key={i} commodity={commodity} index={i} />
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-20 text-center">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                        style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                        <UtensilsCrossed size={22} style={{ color: C.faint }} />
                      </div>
                      <p className="font-serif text-lg font-bold mb-1" style={{ color: 'rgba(245,230,216,0.5)' }}>Pilih menu di sebelah kiri</p>
                      <p className="text-xs" style={{ color: C.faint }}>
                        Klik salah satu menu yang terdeteksi untuk melihat<br />rekomendasi bahan baku & produk petani.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
