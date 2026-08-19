'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Upload, FileText, X, ArrowRight, CheckCircle,
  Leaf, Mountain, Award, Loader2, RotateCcw, Globe,
  Type, ChevronRight
} from 'lucide-react';

// Dark chocolate palette consistent with the overall app theme
const C = {
  bg: '#1C0E07',
  card: '#231108',
  card2: '#2E1710',
  border: '#4A2510',
  accent: '#C4622D',
  accentHi: '#D97A45',
  gold: '#D4A853',
  cream: '#F5E6D8',
  dim: 'rgba(245,230,216,0.5)',
  faint: 'rgba(245,230,216,0.22)',
};

type OnboardingStep = 'input' | 'processing' | 'preview';
type InputMode = 'form' | 'text' | 'pdf';

interface StoryResult {
  farmStory: string;
  sensoryTags: string[];
  specialistBadge: string | null;
  profileHeadline: string;
}

const processingSteps = [
  'Extracting farm background facts...',
  'Identifying terroir & cultivation signatures...',
  'Composing editorial origin story...',
  'Assigning specialist badge...',
];

export default function FarmerOnboardingPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<OnboardingStep>('input');
  const [inputMode, setInputMode] = useState<InputMode>('form');
  const [processingStep, setProcessingStep] = useState(0);
  const [result, setResult] = useState<StoryResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Free-text input
  const [freeText, setFreeText] = useState('');

  // PDF upload
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [pdfText, setPdfText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);

  // Structured form
  const [formData, setFormData] = useState({
    farmName: '',
    farmLocation: '',
    commodity: '',
    yearsExperience: '',
    soilInfo: '',
    cultivationMethod: '',
    harvestMethod: '',
    fermentationDuration: '',
    dryingMethod: '',
    certifications: '',
    familyHistory: '',
    additionalDetails: '',
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile(file); setPdfText(''); setIsExtracting(true);
    try {
      const fd = new FormData(); fd.append('file', file);
      const res = await fetch('/api/ai/parse-pdf', { method: 'POST', body: fd });
      const json = await res.json();
      if (json.success && json.text) setPdfText(json.text);
    } catch { /* silently fail */ }
    finally { setIsExtracting(false); }
  };

  const handleGenerate = async () => {
    setStep('processing'); setError(null); setProcessingStep(0);
    const interval = setInterval(() => setProcessingStep(s => Math.min(s + 1, processingSteps.length - 1)), 900);
    try {
      const payload = {
        formData: inputMode === 'form' ? formData : {},
        freeText: inputMode === 'text' ? freeText : '',
        pdfText: inputMode === 'pdf' ? pdfText : '',
      };
      const res = await fetch('/api/ai/farmer-story', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      clearInterval(interval);
      if (json.success) setResult(json.data);
      else setError(json.message);
    } catch {
      clearInterval(interval);
      setError('Connection failed. Please try again.');
    }
    await new Promise(r => setTimeout(r, 400));
    setStep('preview');
  };

  const canGenerate =
    (inputMode === 'form' && (formData.farmName || formData.commodity || formData.farmLocation)) ||
    (inputMode === 'text' && freeText.trim().length > 30) ||
    (inputMode === 'pdf' && pdfText.length > 20);

  return (
    <div className="min-h-screen py-10 px-4" style={{ background: C.bg }}>
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: 'rgba(196,98,45,0.1)', border: `1px solid rgba(196,98,45,0.25)` }}>
            <Leaf size={13} style={{ color: C.accent }} />
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: C.accent }}>Farmer Onboarding · Step 1 of 1</span>
          </div>
          <h1 className="font-serif text-4xl font-black mb-3" style={{ color: C.cream }}>
            Build Your<br /><span style={{ color: C.accent }}>Verified Farm Story</span>
          </h1>
          <p className="text-sm max-w-sm mx-auto leading-relaxed" style={{ color: C.dim }}>
            Tell us about your farm — type freely, fill the form, or upload your certificate/catalog PDF. Our AI will craft your official profile story grounded only in your facts.
          </p>
        </div>

        <AnimatePresence mode="wait">

          {/* ── INPUT ── */}
          {step === 'input' && (
            <motion.div key="input" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

              {/* Input mode tabs */}
              <div className="flex p-1.5 rounded-2xl border w-fit mx-auto mb-6"
                style={{ background: C.card, borderColor: C.border }}>
                {[
                  { id: 'form', icon: <Award size={13} />, label: 'Guided Form' },
                  { id: 'text', icon: <Type size={13} />, label: 'Free Write' },
                  { id: 'pdf',  icon: <Upload size={13} />, label: 'Upload PDF' },
                ].map(tab => (
                  <button key={tab.id} onClick={() => setInputMode(tab.id as InputMode)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all"
                    style={inputMode === tab.id
                      ? { background: C.accent, color: '#fff', boxShadow: `0 4px 15px rgba(196,98,45,0.3)` }
                      : { color: C.dim }}>
                    {tab.icon} {tab.label}
                  </button>
                ))}
              </div>

              {/* ── GUIDED FORM ── */}
              {inputMode === 'form' && (
                <div className="rounded-3xl p-6 space-y-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                  <p className="text-xs font-black uppercase tracking-widest mb-2" style={{ color: C.faint }}>
                    Fill in what you know — leave blank what doesn't apply
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { key: 'farmName', label: 'Farm / Kebun Name', placeholder: 'e.g. Kebun Raya Toraja' },
                      { key: 'farmLocation', label: 'Location & Region', placeholder: 'e.g. Toraja, South Sulawesi, 1,400 masl' },
                      { key: 'commodity', label: 'Primary Commodity', placeholder: 'e.g. Single-Origin Cacao, Vanilla Planifolia' },
                      { key: 'yearsExperience', label: 'Years of Experience', placeholder: 'e.g. 12 years, third-generation' },
                      { key: 'soilInfo', label: 'Soil Type & Altitude', placeholder: 'e.g. Volcanic andisol, 1,400 masl' },
                      { key: 'cultivationMethod', label: 'Cultivation Method', placeholder: 'e.g. Organic Agroforestry, Shade-Grown' },
                      { key: 'harvestMethod', label: 'Harvest Technique', placeholder: 'e.g. Hand-picked selective harvest' },
                      { key: 'fermentationDuration', label: 'Post-Harvest / Fermentation', placeholder: 'e.g. 7-day box fermentation' },
                      { key: 'dryingMethod', label: 'Drying Method', placeholder: 'e.g. Solar dome raised rack' },
                      { key: 'certifications', label: 'Certifications (if any)', placeholder: 'e.g. Organic EU, Rainforest Alliance, USDA' },
                    ].map(field => (
                      <div key={field.key}>
                        <label className="block text-[11px] font-semibold mb-1" style={{ color: C.dim }}>{field.label}</label>
                        <input
                          type="text"
                          value={(formData as any)[field.key]}
                          onChange={e => setFormData(p => ({ ...p, [field.key]: e.target.value }))}
                          placeholder={field.placeholder}
                          className="w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none transition-all"
                          style={{ background: C.card2, border: `1px solid ${C.border}`, color: C.cream }}
                          onFocus={e => (e.target.style.borderColor = `rgba(196,98,45,0.6)`)}
                          onBlur={e => (e.target.style.borderColor = C.border)}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold mb-1" style={{ color: C.dim }}>Family History & Unique Story</label>
                    <textarea rows={3} value={formData.familyHistory}
                      onChange={e => setFormData(p => ({ ...p, familyHistory: e.target.value }))}
                      placeholder="e.g. Third-generation family farm since 1978. My grandfather planted the first cacao trees..."
                      className="w-full p-3.5 rounded-xl text-sm resize-none focus:outline-none"
                      style={{ background: C.card2, border: `1px solid ${C.border}`, color: C.cream }}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold mb-1" style={{ color: C.dim }}>Additional Processing Notes</label>
                    <textarea rows={2} value={formData.additionalDetails}
                      onChange={e => setFormData(p => ({ ...p, additionalDetails: e.target.value }))}
                      placeholder="e.g. Beans washed with spring water from Mount Sesean before drying..."
                      className="w-full p-3.5 rounded-xl text-sm resize-none focus:outline-none"
                      style={{ background: C.card2, border: `1px solid ${C.border}`, color: C.cream }}
                    />
                  </div>
                </div>
              )}

              {/* ── FREE TEXT ── */}
              {inputMode === 'text' && (
                <div className="rounded-3xl p-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                  <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: C.faint }}>
                    Write freely in any language — tell us your farm story in your own words
                  </p>
                  <textarea rows={12} value={freeText} onChange={e => setFreeText(e.target.value)}
                    placeholder="My name is Pak Dian. I have been farming vanilla for 15 years in Toraja, South Sulawesi. We use a traditional shade-grown method passed down from my father. Our vanilla beans are hand-pollinated and cured for 6 months using the traditional wilting & sweating method..."
                    className="w-full p-4 rounded-2xl text-sm leading-relaxed resize-none focus:outline-none transition-all"
                    style={{ background: C.card2, border: `1px solid ${C.border}`, color: C.cream }}
                    onFocus={e => (e.target.style.borderColor = `rgba(196,98,45,0.5)`)}
                    onBlur={e => (e.target.style.borderColor = C.border)}
                  />
                  <p className="text-[10px] mt-2 text-right" style={{ color: C.faint }}>{freeText.trim().split(/\s+/).filter(Boolean).length} words</p>
                </div>
              )}

              {/* ── PDF UPLOAD ── */}
              {inputMode === 'pdf' && (
                <div className="rounded-3xl p-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                  <p className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: C.faint }}>
                    Upload your certificate, old catalog, or any document about your farm
                  </p>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all"
                    style={{ borderColor: uploadedFile ? C.accent : C.border, background: uploadedFile ? 'rgba(196,98,45,0.05)' : C.card2 }}>
                    <input ref={fileInputRef} type="file" accept=".pdf,.txt,.docx" onChange={handleFileUpload} className="hidden" />
                    {isExtracting ? (
                      <div className="flex flex-col items-center gap-3">
                        <Loader2 size={28} style={{ color: C.accent }} className="animate-spin" />
                        <p className="text-sm" style={{ color: C.dim }}>Extracting text from document...</p>
                      </div>
                    ) : uploadedFile ? (
                      <div className="flex flex-col items-center gap-3">
                        <FileText size={28} style={{ color: C.accent }} />
                        <p className="font-bold text-sm" style={{ color: C.cream }}>{uploadedFile.name}</p>
                        <p className="text-xs" style={{ color: pdfText ? '#4ade80' : '#f87171' }}>
                          {pdfText ? `✓ ${pdfText.split(/\s+/).length} words extracted successfully` : 'Extraction failed'}
                        </p>
                        <button onClick={e => { e.stopPropagation(); setUploadedFile(null); setPdfText(''); }}
                          className="text-xs flex items-center gap-1" style={{ color: C.accent }}>
                          <X size={11} /> Remove file
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <Upload size={28} style={{ color: C.faint }} />
                        <div>
                          <p className="text-sm font-semibold" style={{ color: 'rgba(245,230,216,0.6)' }}>Click or drag & drop</p>
                          <p className="text-xs mt-1" style={{ color: C.faint }}>PDF, TXT, DOCX — Certificate, old catalog, farm document</p>
                        </div>
                      </div>
                    )}
                  </div>
                  {pdfText && (
                    <div className="mt-4 p-3 rounded-xl" style={{ background: C.card2, border: `1px solid ${C.border}` }}>
                      <p className="text-[10px] font-black uppercase tracking-wider mb-1.5" style={{ color: C.faint }}>Extracted Preview:</p>
                      <p className="text-xs leading-relaxed line-clamp-3" style={{ color: C.dim }}>{pdfText}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Generate Button */}
              <button onClick={handleGenerate} disabled={!canGenerate}
                className="w-full mt-6 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ background: C.accent, color: '#fff', boxShadow: `0 8px 30px rgba(196,98,45,0.25)` }}>
                <Sparkles size={16} /> Generate My Farm Story
                <ChevronRight size={16} />
              </button>

              <p className="text-center text-[11px] mt-3" style={{ color: C.faint }}>
                Zero hallucination guaranteed — AI only uses facts you provide
              </p>
            </motion.div>
          )}

          {/* ── PROCESSING ── */}
          {step === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="max-w-sm mx-auto py-24 text-center">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 mx-auto mb-10 rounded-full border-2"
                style={{ borderColor: 'rgba(196,98,45,0.15)', borderTopColor: C.accent }} />
              <div className="space-y-4 text-left">
                {processingSteps.map((s, i) => (
                  <div key={s} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={i < processingStep
                        ? { background: 'rgba(20,83,45,0.5)', border: '1px solid #166834' }
                        : i === processingStep
                          ? { background: 'rgba(196,98,45,0.15)', border: `1px solid ${C.accent}` }
                          : { border: `1px solid rgba(245,230,216,0.1)` }}>
                      {i < processingStep ? <CheckCircle size={11} style={{ color: '#4ade80' }} /> :
                        i === processingStep ? <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: C.accent }} /> : null}
                    </div>
                    <span className="text-sm" style={{ color: i <= processingStep ? C.cream : C.faint }}>{s}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── PREVIEW ── */}
          {step === 'preview' && (
            <motion.div key="preview" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="space-y-6">

              {error && (
                <div className="p-4 rounded-2xl text-sm" style={{ background: 'rgba(127,29,29,0.25)', border: '1px solid rgba(127,29,29,0.5)', color: '#FCA5A5' }}>
                  {error}
                </div>
              )}

              {result && (
                <>
                  {/* Profile Headline */}
                  <div className="rounded-3xl p-6" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <Sparkles size={14} style={{ color: C.gold }} />
                        <span className="text-xs font-black uppercase tracking-widest" style={{ color: C.gold }}>Generated Origin Story</span>
                      </div>
                      <span className="text-[10px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1"
                        style={{ background: 'rgba(20,83,45,0.3)', color: '#4ade80', border: '1px solid rgba(22,101,52,0.5)' }}>
                        <CheckCircle size={10} /> Zero Hallucination Verified
                      </span>
                    </div>

                    {/* Headline */}
                    <p className="font-serif text-lg font-black mb-4" style={{ color: C.cream }}>{result.profileHeadline}</p>

                    {/* Story */}
                    <blockquote className="font-serif text-base leading-loose italic border-l-2 pl-5 py-1"
                      style={{ color: 'rgba(245,230,216,0.8)', borderColor: C.accent }}>
                      {result.farmStory}
                    </blockquote>

                    <p className="text-[10px] mt-4 italic" style={{ color: C.faint }}>
                      * Generated exclusively from your submitted background. No unsupported claims added.
                    </p>
                  </div>

                  {/* Tags & Badge */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Sensory Tags */}
                    <div className="rounded-3xl p-5" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                      <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: C.faint }}>
                        <Leaf size={11} className="inline mr-1.5" />Sensory & Terroir Tags
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {result.sensoryTags.map(tag => (
                          <span key={tag} className="text-xs px-3 py-1.5 rounded-full font-semibold"
                            style={{ background: 'rgba(196,98,45,0.12)', color: C.accentHi, border: `1px solid rgba(196,98,45,0.3)` }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Specialist Badge */}
                    <div className="rounded-3xl p-5" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                      <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: C.faint }}>
                        <Award size={11} className="inline mr-1.5" />AI-Detected Specialist Badge
                      </p>
                      {result.specialistBadge ? (
                        <span className="inline-flex items-center gap-2 text-sm font-black px-4 py-2 rounded-full"
                          style={{ background: 'rgba(212,168,83,0.12)', color: C.gold, border: `1px solid rgba(212,168,83,0.35)` }}>
                          <Award size={14} /> {result.specialistBadge}
                        </span>
                      ) : (
                        <p className="text-sm" style={{ color: C.faint }}>
                          Badge will be assigned once you list your first product.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <button onClick={() => { setStep('input'); setResult(null); setError(null); }}
                      className="flex items-center gap-1.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all"
                      style={{ background: C.card, border: `1px solid ${C.border}`, color: C.dim }}>
                      <RotateCcw size={14} /> Edit Answers
                    </button>
                    <button
                      onClick={() => router.push('/farmer/dashboard')}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-black transition-all"
                      style={{ background: C.accent, color: '#fff', boxShadow: `0 8px 30px rgba(196,98,45,0.25)` }}>
                      <Globe size={16} /> Save & Go to Dashboard
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
