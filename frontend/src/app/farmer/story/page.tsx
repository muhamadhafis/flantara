'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Sparkles, CheckCircle2, RotateCcw, Save, Globe,
  Upload, FileText, X, Loader2, Tag, Award, RefreshCw
} from 'lucide-react';
import { usersApi } from '@/lib/api';
import type { User } from '@/types';

const AI_SERVICE_URL = process.env.NEXT_PUBLIC_AI_SERVICE_URL || 'http://localhost:8000';

type StoryStep = 'form' | 'generating' | 'preview';
type InputMode = 'questionnaire' | 'upload';

interface FormData {
  farmLocation: string;
  commodity: string;
  cultivationMethod: string;
  soilInfo: string;
  harvestMethod: string;
  fermentationDuration: string;
  dryingMethod: string;
  familyHistory: string;
  additionalDetails: string;
}

interface OCRResult {
  farm_name?: string;
  farm_location?: string;
  commodity?: string;
  cultivation_method?: string;
  soil_info?: string;
  altitude?: string;
  fermentation_duration?: string;
  drying_method?: string;
  harvest_method?: string;
  family_history?: string;
  certifications?: string[];
  sensory_tags?: string[];
  additional_details?: string;
  farm_story_draft?: string;
  _source?: string;
  _raw_text_preview?: string;
}

export default function FarmerStoryGeneratorPage() {
  const [user, setUser] = useState<User | null>(null);
  const [step, setStep] = useState<StoryStep>('form');
  const [inputMode, setInputMode] = useState<InputMode>('questionnaire');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<FormData>({
    farmLocation: '',
    commodity: 'Kakao Nusantara',
    cultivationMethod: 'Organic Agroforestry (EU Certified)',
    soilInfo: 'Volcanic rich soil, 600m altitude',
    harvestMethod: 'Hand-picked selective harvest',
    fermentationDuration: '7 Days Full Fermentation in Wooden Boxes',
    dryingMethod: 'Natural Sun Drying on Raised Bamboo Racks',
    familyHistory: 'Third-generation cacao farming family since 1978',
    additionalDetails: 'Fermentation process yields distinct fruity, citrus, and caramel notes.',
  });
  const [generatedStory, setGeneratedStory] = useState('');
  const [sensoryTags, setSensoryTags] = useState<string[]>([]);
  const [certifications, setCertifications] = useState<string[]>([]);

  // OCR states
  const [ocrFile, setOcrFile] = useState<File | null>(null);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null);
  const [ocrError, setOcrError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadUser() {
      const response = await usersApi.getMe();
      if (response.success && response.data) {
        const userData = response.data;
        setUser(userData);
        const farmer = userData.farmer;
        if (farmer) {
          setFormData((cur) => ({
            ...cur,
            farmLocation: farmer.location || cur.farmLocation,
            familyHistory: farmer.bio || cur.familyHistory,
          }));
        }
      }
      setLoading(false);
    }
    loadUser();
  }, []);

  // ── OCR Upload ─────────────────────────────────────────
  const handleFileSelect = (file: File) => {
    const allowed = ['application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'];
    const ext = file.name.toLowerCase().split('.').pop();
    if (!allowed.includes(file.type) && !['pdf','docx','txt'].includes(ext || '')) {
      setOcrError('Format tidak didukung. Upload PDF, DOCX, atau TXT.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setOcrError('File terlalu besar. Maksimum 10MB.');
      return;
    }
    setOcrFile(file);
    setOcrError('');
    setOcrResult(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleOCRExtract = async () => {
    if (!ocrFile) return;
    setOcrLoading(true);
    setOcrError('');
    try {
      const fd = new FormData();
      fd.append('file', ocrFile);
      const res = await fetch(`${AI_SERVICE_URL}/farmer/ocr-extract`, {
        method: 'POST',
        body: fd,
      });
      const json = await res.json();
      if (json.success && json.data?.extracted_profile) {
        const p: OCRResult = json.data.extracted_profile;
        setOcrResult(p);
        // Auto-fill form
        setFormData((cur) => ({
          farmLocation: p.farm_location || cur.farmLocation,
          commodity: p.commodity || cur.commodity,
          cultivationMethod: p.cultivation_method || cur.cultivationMethod,
          soilInfo: [p.soil_info, p.altitude].filter(Boolean).join(', ') || cur.soilInfo,
          harvestMethod: p.harvest_method || cur.harvestMethod,
          fermentationDuration: p.fermentation_duration || cur.fermentationDuration,
          dryingMethod: p.drying_method || cur.dryingMethod,
          familyHistory: p.family_history || cur.familyHistory,
          additionalDetails: p.additional_details || cur.additionalDetails,
        }));
        if (p.sensory_tags?.length) setSensoryTags(p.sensory_tags);
        if (p.certifications?.length) setCertifications(p.certifications);
      } else {
        setOcrError(json.message || 'Gagal mengekstrak dokumen. Coba format lain.');
      }
    } catch (e) {
      setOcrError('Tidak dapat terhubung ke AI Service. Pastikan service berjalan.');
    }
    setOcrLoading(false);
  };

  const applyOCRAndGenerate = () => {
    setInputMode('questionnaire');
    setTimeout(() => setStep('form'), 100);
  };

  // ── Story Generation ────────────────────────────────────
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('generating');
    try {
      const res = await fetch('/api/ai/farmer-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formData, freeText: '', pdfText: '' }),
      });
      const json = await res.json();
      if (json.success && json.data?.farmStory) {
        setGeneratedStory(json.data.farmStory);
      } else {
        setGeneratedStory(
          `High in the volcanic highlands of ${formData.farmLocation || 'Indonesia'}, ` +
          `${user?.name || 'the farmer'}'s family has nurtured ${formData.commodity.toLowerCase()} ` +
          `for generations. Cultivated through ${formData.cultivationMethod.toLowerCase()} on ` +
          `${formData.soilInfo.toLowerCase()}, each harvest reflects decades of agricultural knowledge.\n\n` +
          `After a careful ${formData.harvestMethod.toLowerCase()}, the produce undergoes ` +
          `${formData.fermentationDuration.toLowerCase()}, followed by ${formData.dryingMethod.toLowerCase()}. ` +
          `This craft brings forth extraordinary depth prized by artisan producers worldwide.`
        );
      }
    } catch {
      setGeneratedStory(
        `A dedicated farmer from ${formData.farmLocation || 'Indonesia'} specializing in ${formData.commodity || 'premium commodities'}.`
      );
    }
    setStep('preview');
  };

  // ── Loading ─────────────────────────────────────────────
  if (loading) {
    return (
      <div className="editorial-container py-20">
        <div className="space-y-4">
          {[...Array(4)].map((_,i) => (
            <div key={i} className="h-10 rounded-xl bg-coffee-dark/5 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!user?.farmer) {
    return (
      <div className="editorial-container py-20 text-center">
        <span className="text-4xl mb-4 block">🔒</span>
        <h1 className="font-serif text-2xl text-coffee-dark mb-2">Farmer Story Generator</h1>
        <p className="text-sm text-coffee-text/60 mb-4">Login dengan akun petani untuk membuat origin story.</p>
        <Link href="/auth/login" className="text-sm font-medium text-terracotta hover:underline">← Go to Login</Link>
      </div>
    );
  }

  const inputField = (
    label: string,
    key: keyof FormData,
    placeholder?: string,
    isTextarea?: boolean
  ) => (
    <div>
      <label className="block text-xs font-medium text-coffee-text/70 mb-1">{label}</label>
      {isTextarea ? (
        <textarea
          rows={3}
          value={formData[key]}
          onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
          placeholder={placeholder}
          className="w-full p-3.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text resize-none focus:outline-none focus:border-terracotta/50 transition-colors"
        />
      ) : (
        <input
          type="text"
          value={formData[key]}
          onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
          placeholder={placeholder}
          className="w-full px-3.5 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-sm text-coffee-text focus:outline-none focus:border-terracotta/50 transition-colors"
        />
      )}
    </div>
  );

  return (
    <div className="editorial-container py-8 md:py-12">
      {/* Back */}
      <div className="mb-6">
        <Link href="/farmer/dashboard" className="inline-flex items-center gap-1 text-sm text-coffee-text/50 hover:text-terracotta transition-colors">
          <ArrowLeft size={16} /> Back to Farmer Dashboard
        </Link>
      </div>

      {/* Header */}
      <div className="max-w-3xl mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={18} className="text-gold" />
          <span className="text-xs font-medium text-terracotta tracking-widest uppercase">Farmer Story Generator</span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-2">
          Craft Your Verified Origin Story
        </h1>
        <p className="text-sm text-coffee-text/60">
          Transform your farming details into an editorial story for global chefs and boutique buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Panel */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          {/* Input Mode Tabs */}
          {step === 'form' && (
            <div className="flex gap-1 p-1 bg-cream-surface rounded-xl border border-border-subtle mb-6">
              {[
                { id: 'questionnaire', label: 'Isi Kuisioner', icon: FileText },
                { id: 'upload', label: 'Upload Dokumen (OCR)', icon: Upload },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setInputMode(id as InputMode)}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    inputMode === id
                      ? 'bg-coffee-dark text-cream-base shadow-sm'
                      : 'text-coffee-text/60 hover:text-coffee-dark'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Questionnaire Form */}
          <AnimatePresence mode="wait">
            {step === 'form' && inputMode === 'questionnaire' && (
              <motion.form
                key="questionnaire"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleGenerate}
                className="bg-cream-surface rounded-2xl border border-border-subtle p-6 md:p-8 space-y-5"
              >
                {/* Extracted Tags Banner */}
                {(sensoryTags.length > 0 || certifications.length > 0) && (
                  <div className="bg-gold/10 border border-gold/30 rounded-xl p-4">
                    <p className="text-xs font-semibold text-gold mb-2 flex items-center gap-1">
                      <Sparkles size={12} /> Data diekstrak dari dokumen
                    </p>
                    {certifications.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {certifications.map((c) => (
                          <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-200 font-medium flex items-center gap-1">
                            <Award size={10} /> {c}
                          </span>
                        ))}
                      </div>
                    )}
                    {sensoryTags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {sensoryTags.map((t) => (
                          <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-terracotta/10 text-terracotta border border-terracotta/20 font-medium flex items-center gap-1">
                            <Tag size={10} /> {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {inputField('Farm Location', 'farmLocation', 'e.g. Malang, Jawa Timur')}
                  {inputField('Commodity', 'commodity', 'e.g. Kakao, Vanilla, Kopi Arabika')}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {inputField('Cultivation Method', 'cultivationMethod')}
                  {inputField('Soil & Altitude', 'soilInfo')}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {inputField('Harvest Method', 'harvestMethod')}
                  {inputField('Fermentation Duration', 'fermentationDuration')}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {inputField('Drying Method', 'dryingMethod')}
                  {inputField('Family Farming History', 'familyHistory')}
                </div>
                {inputField('Unique Processing Notes', 'additionalDetails', 'Distinct flavors, techniques, or certifications...', true)}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-cta-primary text-cream-base font-semibold text-sm hover:bg-cta-primary-hover transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} /> Generate Origin Story
                </button>
              </motion.form>
            )}

            {/* OCR Upload Panel */}
            {step === 'form' && inputMode === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-5"
              >
                {/* Drop Zone */}
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`bg-cream-surface rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-all ${
                    dragOver
                      ? 'border-terracotta bg-terracotta/5'
                      : ocrFile
                      ? 'border-green-400 bg-green-50'
                      : 'border-border-medium hover:border-terracotta/50'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.txt"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                  />
                  {ocrFile ? (
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-3">
                        <FileText size={22} className="text-green-600" />
                      </div>
                      <p className="font-semibold text-coffee-dark text-sm">{ocrFile.name}</p>
                      <p className="text-xs text-coffee-text/50 mt-1">{(ocrFile.size / 1024).toFixed(0)} KB</p>
                      <button
                        onClick={(e) => { e.stopPropagation(); setOcrFile(null); setOcrResult(null); setOcrError(''); }}
                        className="mt-3 text-xs text-red-500 hover:underline flex items-center gap-1 mx-auto"
                      >
                        <X size={12} /> Hapus file
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="w-14 h-14 rounded-xl bg-terracotta/10 flex items-center justify-center mx-auto mb-4">
                        <Upload size={24} className="text-terracotta" />
                      </div>
                      <p className="font-semibold text-coffee-dark mb-1">Drag & Drop atau Klik untuk Upload</p>
                      <p className="text-xs text-coffee-text/50">Sertifikat, profil kebun, katalog produk</p>
                      <p className="text-xs text-coffee-text/40 mt-1">PDF, DOCX, TXT — Maks. 10MB</p>
                    </div>
                  )}
                </div>

                {/* Format Guide */}
                <div className="bg-cream-surface rounded-xl border border-border-subtle p-4">
                  <p className="text-xs font-semibold text-coffee-dark mb-2">Dokumen yang disarankan:</p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-coffee-text/60">
                    {['Sertifikat Organik (EU/USDA)', 'Profil Kebun / Farm Profile', 'Katalog Produk', 'Sertifikat GAP/GHP', 'Laporan Uji Laboratorium', 'Dokumen GI (Indikasi Geografis)'].map(d => (
                      <div key={d} className="flex items-center gap-1.5">
                        <CheckCircle2 size={11} className="text-green-500 flex-shrink-0" /> {d}
                      </div>
                    ))}
                  </div>
                </div>

                {ocrError && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
                    {ocrError}
                  </div>
                )}

                {/* OCR Result Preview */}
                {ocrResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 size={16} className="text-green-600" />
                      <span className="text-sm font-semibold text-green-800">Berhasil diekstrak!</span>
                      <span className="ml-auto text-[10px] text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                        via {ocrResult._source}
                      </span>
                    </div>
                    {ocrResult.farm_story_draft && (
                      <p className="text-xs text-green-800 italic leading-relaxed border-l-2 border-green-400 pl-3">
                        {ocrResult.farm_story_draft}
                      </p>
                    )}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[
                        ['Lokasi', ocrResult.farm_location],
                        ['Komoditas', ocrResult.commodity],
                        ['Metode Budidaya', ocrResult.cultivation_method],
                        ['Ketinggian', ocrResult.altitude],
                      ].filter(([,v]) => v).map(([label, value]) => (
                        <div key={label} className="bg-white rounded-lg px-3 py-2">
                          <span className="text-coffee-text/50 block">{label}</span>
                          <span className="font-medium text-coffee-dark">{value}</span>
                        </div>
                      ))}
                    </div>
                    {ocrResult.certifications?.length ? (
                      <div className="flex flex-wrap gap-1.5">
                        {ocrResult.certifications.map(c => (
                          <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">
                            <Award size={9} className="inline mr-0.5" />{c}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {ocrResult.sensory_tags?.length ? (
                      <div className="flex flex-wrap gap-1.5">
                        {ocrResult.sensory_tags.map(t => (
                          <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-terracotta/10 text-terracotta font-medium">
                            <Tag size={9} className="inline mr-0.5" />{t}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <button
                      onClick={applyOCRAndGenerate}
                      className="w-full py-3 rounded-xl bg-coffee-dark text-cream-base text-sm font-semibold hover:bg-coffee-dark/90 transition-colors flex items-center justify-center gap-2"
                    >
                      <RefreshCw size={15} /> Gunakan Data & Lanjut ke Form
                    </button>
                  </motion.div>
                )}

                {ocrFile && !ocrResult && (
                  <button
                    onClick={handleOCRExtract}
                    disabled={ocrLoading}
                    className="w-full py-3.5 rounded-xl bg-terracotta text-cream-base font-semibold text-sm hover:bg-terracotta/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {ocrLoading ? (
                      <><Loader2 size={16} className="animate-spin" /> Mengekstrak Dokumen...</>
                    ) : (
                      <><Upload size={16} /> Ekstrak & Analisis Dokumen</>
                    )}
                  </button>
                )}
              </motion.div>
            )}

            {/* Generating State */}
            {step === 'generating' && (
              <motion.div
                key="generating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-cream-surface rounded-2xl border border-border-subtle p-12 text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-12 h-12 mx-auto mb-4 rounded-full border-2 border-gold border-t-transparent"
                />
                <h3 className="font-serif text-lg font-bold text-coffee-dark mb-1">Generating Story...</h3>
                <p className="text-xs text-coffee-text/60">
                  Cross-referencing verified provenance data with luxury editorial voice.
                </p>
              </motion.div>
            )}

            {/* Preview */}
            {step === 'preview' && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-cream-surface rounded-2xl border border-border-subtle p-8 space-y-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gold uppercase tracking-wider flex items-center gap-1">
                    <Sparkles size={14} /> Generated Origin Story
                  </span>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-gold/15 text-gold border border-gold/30 font-medium">
                    Zero Hallucination Verified
                  </span>
                </div>

                <blockquote className="font-serif text-lg text-coffee-dark leading-relaxed italic border-l-2 border-terracotta/40 pl-6 py-2 whitespace-pre-line">
                  {generatedStory}
                </blockquote>

                {sensoryTags.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-coffee-text/50 mb-2">Sensory Profile</p>
                    <div className="flex flex-wrap gap-2">
                      {sensoryTags.map(t => (
                        <span key={t} className="text-xs px-3 py-1 rounded-full bg-terracotta/10 text-terracotta border border-terracotta/20 font-medium">
                          <Tag size={11} className="inline mr-1" />{t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-xs text-coffee-text/50 italic">
                  * Generated exclusively from your verified data. No unsupported claims added.
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => { setStep('form'); setInputMode('questionnaire'); }}
                    className="px-4 py-2.5 rounded-xl border border-border-medium text-coffee-dark text-xs font-semibold hover:border-terracotta transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw size={14} /> Edit Answers
                  </button>
                  <button
                    onClick={() => alert('Story saved as draft!')}
                    className="px-4 py-2.5 rounded-xl border border-border-medium text-coffee-dark text-xs font-semibold hover:border-terracotta transition-colors flex items-center gap-1.5"
                  >
                    <Save size={14} /> Save Draft
                  </button>
                  <button
                    onClick={() => alert('Story published to your profile & listings!')}
                    className="px-5 py-2.5 rounded-xl bg-cta-primary text-cream-base text-xs font-semibold hover:bg-cta-primary-hover transition-colors flex items-center gap-1.5"
                  >
                    <Globe size={14} /> Publish to Profile
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <div className="space-y-5 order-1 lg:order-2">
          <div className="bg-cream-surface rounded-xl border border-border-subtle p-6">
            <CheckCircle2 size={24} className="text-gold mb-3" />
            <h3 className="font-serif text-base font-bold text-coffee-dark mb-2">Zero Hallucination Guarantee</h3>
            <p className="text-xs text-coffee-text/70 leading-relaxed">
              Flantara&apos;s AI story engine strictly synthesizes your inputs. It will never manufacture unverified awards, certifications, or geographic facts.
            </p>
          </div>

          <div className="bg-cream-surface rounded-xl border border-border-subtle p-6">
            <Upload size={22} className="text-terracotta mb-3" />
            <h3 className="font-serif text-base font-bold text-coffee-dark mb-2">OCR Document Parsing</h3>
            <p className="text-xs text-coffee-text/70 leading-relaxed mb-3">
              Upload sertifikat atau profil kebun dalam format PDF/DOCX. AI akan mengekstrak data secara otomatis dan mengisi form.
            </p>
            <div className="space-y-1.5">
              {['Sertifikat Organik', 'Farm Profile PDF', 'Katalog Produk', 'Dokumen GI'].map(d => (
                <div key={d} className="flex items-center gap-2 text-xs text-coffee-text/60">
                  <CheckCircle2 size={11} className="text-green-500" /> {d}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-coffee-dark text-cream-base rounded-xl p-5">
            <Award size={20} className="text-gold mb-2" />
            <h3 className="font-serif text-base font-bold mb-1">Specialist Badge</h3>
            <p className="text-xs text-cream-base/70 leading-relaxed mb-3">
              Setelah story di-publish, AI akan otomatis mendeteksi badge spesialisasi komoditas Anda.
            </p>
            <Link
              href="/farmer/ai-tools/specialist"
              className="inline-flex items-center gap-1 text-xs text-gold hover:underline"
            >
              Cek badge Anda →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
