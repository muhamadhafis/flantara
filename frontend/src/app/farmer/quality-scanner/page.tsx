'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera, Upload, ArrowLeft, Sparkles, CheckCircle2, ShieldCheck,
  RefreshCw, Award, TrendingUp, AlertTriangle, ChevronRight, Zap,
  FileText, Cpu, Scan, Eye, Flame, Layers, Tag, ExternalLink, Plus
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface QualityAnalysisResult {
  commodityName: string;
  grade: 'AAA' | 'AA' | 'A' | 'B';
  gradeTitle: string;
  score: number; // 0 - 100
  ripenessPercent: number; // 0 - 100
  brixValue: string;
  defectRatePercent: number;
  moisturePercent: number;
  marketPriceEst: string;
  priceDelta: string;
  suggestedBuyers: string[];
  sensoryProfile: { label: string; score: number }[];
  defectsDetected: { name: string; severity: 'low' | 'medium' | 'high'; area: string }[];
  postHarvestAdvice: string[];
  trustScoreBonus: number;
  imagePreview: string;
}

const SAMPLE_PRESETS: { id: string; name: string; origin: string; image: string; result: QualityAnalysisResult }[] = [
  {
    id: 'cacao-berau',
    name: 'Kakao Single-Origin Berau',
    origin: 'Berau, Kalimantan Timur',
    image: '/images/samples/cacao-berau.png',
    result: {
      commodityName: 'Kakao Single-Origin Berau (Fermented Nibs)',
      grade: 'AAA',
      gradeTitle: 'Super Premium Export Grade (EU Standard)',
      score: 96,
      ripenessPercent: 95,
      brixValue: '18.5° Brix',
      defectRatePercent: 0.8,
      moisturePercent: 6.5,
      marketPriceEst: 'Rp 280.000 / kg',
      priceDelta: '+22% di atas rata-rata pasar lokal',
      suggestedBuyers: [
        'Artisan Chocolatier Jepang (Tokyo)',
        'Pastry Boutique Prancis (Paris)',
        'Flantara Escrow B2B Buyer'
      ],
      sensoryProfile: [
        { label: 'Red Fruit Acidity', score: 92 },
        { label: 'Nutty & Caramel Aroma', score: 88 },
        { label: 'Fermentation Level', score: 96 },
        { label: 'Bittersweet Balance', score: 90 }
      ],
      defectsDetected: [
        { name: 'Cacat Permukaan (Blemish)', severity: 'low', area: '< 1%' },
        { name: 'Jamur / Mold Index', severity: 'low', area: '0.0%' }
      ],
      postHarvestAdvice: [
        'Pertahankan kelembaban ruangan di bawah 65% RH selama pengemasan vacuum bag.',
        'Sertakan hasil pemindaian ini pada dokumen pengapalan ekspor untuk mengklaim klaim garansi Grade AAA.',
        'Gunakan wadah karung goni berlapis GrainPro untuk pengiriman laut.'
      ],
      trustScoreBonus: 15,
      imagePreview: '/images/samples/cacao-berau.png'
    }
  },
  {
    id: 'vanilla-alor',
    name: 'Vanili Planifolia Gourmet Alor',
    origin: 'Pulau Alor, NTT',
    image: '/images/collections/gala-cake.png',
    result: {
      commodityName: 'Vanili Planifolia Gourmet (Black Pods 18cm+)',
      grade: 'AAA',
      gradeTitle: 'Gourmet Pastry Grade (Extra Moisture 35%)',
      score: 98,
      ripenessPercent: 98,
      brixValue: 'Vanillin 2.4%',
      defectRatePercent: 0.2,
      moisturePercent: 34.8,
      marketPriceEst: 'Rp 4.250.000 / kg',
      priceDelta: '+18% di atas indikasi pasar nasional',
      suggestedBuyers: [
        'Executive Pastry Chef Hotel Bintang 5',
        'Distributor Gourmet Ingredient Swiss',
        'Eksportir Rempah Mewah Singapura'
      ],
      sensoryProfile: [
        { label: 'Vanillin Concentration', score: 98 },
        { label: 'Butterscotch Aroma', score: 95 },
        { label: 'Pod Suppleness & Oiliness', score: 97 },
        { label: 'Color Uniformity', score: 96 }
      ],
      defectsDetected: [
        { name: 'Kekeringan Ujung (Tip Split)', severity: 'low', area: '0.2%' }
      ],
      postHarvestAdvice: [
        'Bungkus polong dalam kertas minyak khusus sebelum dimasukkan ke dalam kotak kayu cedar.',
        'Hindari paparan sinar matahari langsung setelah curing selesai untuk menjaga minyak atsiri.'
      ],
      trustScoreBonus: 20,
      imagePreview: '/images/collections/gala-cake.png'
    }
  },
  {
    id: 'chili-toraja',
    name: 'Cabai Katokkon Organik Toraja',
    origin: 'Toraja Utara, Sulawesi Selatan',
    image: '/images/collections/chili-party.png',
    result: {
      commodityName: 'Cabai Katokkon High-Heat Fresh',
      grade: 'AA',
      gradeTitle: 'High Heat & Floral Specialty Grade',
      score: 91,
      ripenessPercent: 92,
      brixValue: '210.000 SHU',
      defectRatePercent: 1.5,
      moisturePercent: 82.0,
      marketPriceEst: 'Rp 195.000 / kg',
      priceDelta: '+15% di atas pasaran Makassar',
      suggestedBuyers: [
        'Industri Ekstrak Capsaicin & Bumbu Premium',
        'Restoran Horeka Kuliner Nusantara',
        'Pembeli Grosir Pasar Olahan Pedas'
      ],
      sensoryProfile: [
        { label: 'Capsaicin Heat Index', score: 94 },
        { label: 'Floral Citrus Notes', score: 89 },
        { label: 'Skin Firmness', score: 90 },
        { label: 'Color Intensity (Red Index)', score: 92 }
      ],
      defectsDetected: [
        { name: 'Bintik Hitam Daun (Sunspot)', severity: 'low', area: '1.2%' }
      ],
      postHarvestAdvice: [
        'Simpan pada suhu cold storage 8°C - 10°C untuk mempertahankan kerenyahan hingga 14 hari.',
        'Lakukan sortir ulang pada buah bercak sebelum dikemas dalam keranjang ventilasi udara.'
      ],
      trustScoreBonus: 10,
      imagePreview: '/images/collections/chili-party.png'
    }
  },
  {
    id: 'manggis-purwakarta',
    name: 'Manggis Wanayasa Purwakarta',
    origin: 'Purwakarta, Jawa Barat',
    image: '/images/collections/summer-fest.png',
    result: {
      commodityName: 'Manggis Wanayasa Super Export (Purwakarta)',
      grade: 'AAA',
      gradeTitle: 'Fresh Fruit Export Grade (China & Middle East Standard)',
      score: 95,
      ripenessPercent: 90,
      brixValue: '17.8° Brix',
      defectRatePercent: 0.5,
      moisturePercent: 86.0,
      marketPriceEst: 'Rp 98.000 / kg',
      priceDelta: '+25% dibanding pasar buah lokal',
      suggestedBuyers: [
        'Importir Buah Segar Guangzhou (China)',
        'Ritel Supermarket Modern Jakarta',
        'Katering Penerbangan Internasional'
      ],
      sensoryProfile: [
        { label: 'Flesh Snow Whiteness', score: 97 },
        { label: 'Sweet-Sour Balanced Juice', score: 94 },
        { label: 'Calyx Freshness (Ketiak Hijau)', score: 95 },
        { label: 'Pericarp Hardness', score: 93 }
      ],
      defectsDetected: [
        { name: 'Getah Kuning (Yellow Latex)', severity: 'low', area: '0.3%' }
      ],
      postHarvestAdvice: [
        'Bersihkan mahkota calyx dari debu tanah dengan blower udara bersih sebelum packing.',
        'Gunakan kantong plastik berbahan MAP (Modified Atmosphere Packaging) untuk mencegah pembusukan.'
      ],
      trustScoreBonus: 15,
      imagePreview: '/images/collections/summer-fest.png'
    }
  }
];

export default function QualityScannerPage() {
  const [inputMode, setInputMode] = useState<'camera' | 'upload' | 'preset'>('camera');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('cacao-berau');
  
  // Scanning State
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanLog, setScanLog] = useState<string>('');
  
  // Result Output State
  const [analysisResult, setAnalysisResult] = useState<QualityAnalysisResult | null>(null);

  const activeStreamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopCamera = () => {
    if (activeStreamRef.current) {
      activeStreamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      activeStreamRef.current = null;
    }
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  // Initialize Camera & Ensure Strict Hardware Stream Cleanup
  useEffect(() => {
    if (inputMode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopCamera();
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', stopCamera);
    window.addEventListener('popstate', stopCamera);

    return () => {
      stopCamera();
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', stopCamera);
      window.removeEventListener('popstate', stopCamera);
    };
  }, [inputMode, facingMode]);

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facingMode, width: { ideal: 1280 }, height: { ideal: 720 } }
        });
        activeStreamRef.current = mediaStream;
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.play();
        }
        setIsCameraActive(true);
      } else {
        setCameraError('Kamera tidak didukung oleh perangkat atau browser ini.');
      }
    } catch (err: any) {
      console.warn('Camera access denied or failed:', err);
      setCameraError('Akses kamera tidak diizinkan atau tidak tersedia. Silakan gunakan Opsi Upload Foto atau Contoh Panen.');
      setIsCameraActive(false);
    }
  };

  const toggleCameraFacing = () => {
    stopCamera();
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  // Capture Photo from Camera
  const handleCaptureSnapshot = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setUploadedImage(dataUrl);
        runAIScanningProcess(dataUrl, SAMPLE_PRESETS[0].result);
      }
    }
  };

  // Handle File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const resultUrl = event.target?.result as string;
        setUploadedImage(resultUrl);
        runAIScanningProcess(resultUrl, SAMPLE_PRESETS[0].result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Select Sample Preset
  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    const preset = SAMPLE_PRESETS.find((p) => p.id === presetId) || SAMPLE_PRESETS[0];
    setUploadedImage(preset.image);
    runAIScanningProcess(preset.image, preset.result);
  };

  // Simulated AI Laser Scanning Animation
  const runAIScanningProcess = (imgUrl: string, targetResult: QualityAnalysisResult) => {
    setIsScanning(true);
    setScanProgress(0);
    setAnalysisResult(null);

    const logs = [
      'Menghubungkan ke Flantara Vision Engine...',
      'Mendeteksi area permukaan buah & blemish...',
      'Menganalisis matriks kelembaban & indeks Brix...',
      'Memeriksa integritas warna & tingkat kematangan...',
      'Menghitung kecocokan standar ekspor EU & Asia...',
      'Menyusun laporan kualitas final...'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progressPercent = Math.min(100, Math.round((currentStep / logs.length) * 100));
      setScanProgress(progressPercent);
      setScanLog(logs[currentStep - 1] || logs[logs.length - 1]);

      if (currentStep >= logs.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsScanning(false);
          setAnalysisResult({ ...targetResult, imagePreview: imgUrl });
          toast.success(`Pemindaian Selesai! Grade ${targetResult.grade} terdeteksi.`, { icon: '✨' });
        }, 500);
      }
    }, 450);
  };

  return (
    <div className="editorial-container py-6 md:py-10 pb-24 md:pb-12">
      {/* Header Navigation */}
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/farmer/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-coffee-text/60 hover:text-terracotta transition-colors"
        >
          <ArrowLeft size={16} /> Kembali ke Dashboard
        </Link>
        <span className="text-[11px] font-bold text-terracotta bg-terracotta/10 px-3 py-1 rounded-full border border-terracotta/20 flex items-center gap-1">
          <Sparkles size={12} className="text-gold" /> FLANTARA VISION AI v2.4
        </span>
      </div>

      {/* Main Title Banner */}
      <div className="max-w-3xl mb-8">
        <h1 className="font-serif text-2xl md:text-4xl font-bold text-coffee-dark tracking-tight leading-tight mb-2">
          Inspeksi Kualitas Buah & Komoditas Berbasis Kamera AI
        </h1>
        <p className="text-xs md:text-sm text-coffee-text/70 leading-relaxed">
          Gunakan kamera HP atau foto hasil panen Anda untuk mendeteksi grade kualitas, kadar gula (Brix), kelembaban, serta rekomendasi harga pasar ekspor secara instan.
        </p>
      </div>

      {/* Input Mode Selector */}
      <div className="flex gap-2 p-1.5 bg-cream-surface rounded-2xl border border-border-subtle mb-6 max-w-xl shadow-sm">
        <button
          onClick={() => { setInputMode('camera'); setAnalysisResult(null); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
            inputMode === 'camera'
              ? 'bg-coffee-dark text-cream-base shadow-sm'
              : 'text-coffee-text/70 hover:text-coffee-dark'
          }`}
        >
          <Camera size={16} /> Live Kamera
        </button>

        <button
          onClick={() => { setInputMode('upload'); setAnalysisResult(null); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
            inputMode === 'upload'
              ? 'bg-coffee-dark text-cream-base shadow-sm'
              : 'text-coffee-text/70 hover:text-coffee-dark'
          }`}
        >
          <Upload size={16} /> Upload Foto
        </button>

        <button
          onClick={() => { setInputMode('preset'); setAnalysisResult(null); }}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
            inputMode === 'preset'
              ? 'bg-coffee-dark text-cream-base shadow-sm'
              : 'text-coffee-text/70 hover:text-coffee-dark'
          }`}
        >
          <Layers size={16} /> Contoh Panen
        </button>
      </div>

      {/* Main Scanner Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Camera Viewfinder & Scanner Frame (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-coffee-dark border-4 border-coffee-dark/20 shadow-2xl group">
            {/* 1. Live Camera Feed */}
            {inputMode === 'camera' && (
              <div className="relative w-full h-full bg-black flex items-center justify-center">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                <canvas ref={canvasRef} className="hidden" />

                {/* Camera Fallback Error Message */}
                {cameraError && (
                  <div className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center bg-coffee-dark/95 text-cream-base z-10 space-y-3">
                    <AlertTriangle size={36} className="text-gold" />
                    <p className="text-sm font-semibold">{cameraError}</p>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => setInputMode('preset')}
                        className="px-4 py-2 rounded-xl bg-terracotta text-white text-xs font-bold hover:bg-terracotta/90"
                      >
                        Gunakan Contoh Panen
                      </button>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2 rounded-xl bg-white/20 text-white text-xs font-bold hover:bg-white/30"
                      >
                        Upload Foto
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. Upload / Preset Image Preview */}
            {(inputMode === 'upload' || inputMode === 'preset') && (
              <div className="relative w-full h-full bg-coffee-dark flex items-center justify-center">
                {uploadedImage ? (
                  <Image
                    src={uploadedImage}
                    alt="Preview Panen"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="p-8 text-center text-cream-base/60">
                    <Upload size={48} className="mx-auto mb-3 text-terracotta/80" />
                    <p className="text-sm font-medium text-cream-base">Pilih atau Upload Foto Hasil Panen Anda</p>
                    <p className="text-xs text-cream-base/50 mt-1">Format JPG, PNG atau WEBP hingga 10MB</p>
                  </div>
                )}
              </div>
            )}

            {/* AI HUD Bounding Box Overlay (Visible during preview or scan) */}
            <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between z-20">
              {/* Corner Viewfinder Targeting Frame */}
              <div className="relative w-full h-full border-2 border-white/20 rounded-2xl flex items-center justify-center">
                {/* 4 Corner Markers */}
                <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-gold rounded-tl-lg" />
                <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-gold rounded-tr-lg" />
                <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-gold rounded-bl-lg" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-gold rounded-br-lg" />


                {/* Animated Scanning Laser Line */}
                {isScanning && (
                  <motion.div
                    initial={{ top: '0%' }}
                    animate={{ top: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                    className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_15px_#D4AF37]"
                  />
                )}
              </div>
            </div>

            {/* Active Scan Progress Log Overlay */}
            {isScanning && (
              <div className="absolute inset-0 bg-black/70 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-30 space-y-4">
                <div className="w-16 h-16 rounded-full border-4 border-gold border-t-transparent animate-spin flex items-center justify-center">
                  <Cpu size={24} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white mb-1">Memindai Kualitas Panen...</h3>
                  <p className="text-xs font-mono text-gold/90">{scanLog}</p>
                </div>
                <div className="w-full max-w-xs bg-white/10 rounded-full h-2 overflow-hidden border border-white/20">
                  <div
                    className="bg-gold h-full transition-all duration-300 rounded-full"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
                <span className="text-xs font-mono font-bold text-cream-base">{scanProgress}% SELESAI</span>
              </div>
            )}
          </div>

          {/* Camera Action Buttons & Controls */}
          {inputMode === 'camera' && isCameraActive && (
            <div className="flex items-center justify-center gap-4 bg-cream-surface p-4 rounded-2xl border border-border-subtle shadow-sm">
              <button
                onClick={toggleCameraFacing}
                className="px-4 py-3 rounded-xl bg-white border border-border-subtle text-coffee-dark text-xs font-semibold hover:bg-cream-base flex items-center gap-2"
              >
                <RefreshCw size={16} /> Putar Kamera
              </button>

              <button
                onClick={handleCaptureSnapshot}
                disabled={isScanning}
                className="px-8 py-3.5 rounded-2xl bg-terracotta hover:bg-terracotta/90 text-white text-sm font-bold shadow-lg flex items-center gap-2 scale-105 transition-all"
              >
                <Camera size={20} /> Ambil Foto & Analisis
              </button>
            </div>
          )}

          {/* Hidden File Input for Upload Mode */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileUpload}
          />

          {/* Upload Button */}
          {inputMode === 'upload' && (
            <div className="bg-cream-surface p-6 rounded-2xl border border-border-subtle text-center space-y-4 shadow-sm">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3.5 rounded-xl bg-terracotta text-white font-bold text-sm hover:bg-terracotta/90 transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Upload size={18} /> Pilih Gambar Panen dari Galeri
              </button>
              <p className="text-xs text-coffee-text/60">
                Ambil foto jarak dekat (close-up) dengan pencahayaan cukup untuk hasil akurasi tertinggi.
              </p>
            </div>
          )}

          {/* Preset Samples Picker */}
          {inputMode === 'preset' && (
            <div className="bg-cream-surface p-5 rounded-2xl border border-border-subtle space-y-3 shadow-sm">
              <h4 className="text-xs font-bold text-coffee-dark uppercase tracking-wider flex items-center gap-1.5">
                <Layers size={14} className="text-terracotta" /> Pilih Contoh Panen Teruji
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      selectedPresetId === preset.id
                        ? 'border-terracotta bg-terracotta/10 ring-2 ring-terracotta/20 scale-[1.02]'
                        : 'border-border-subtle bg-white hover:border-terracotta/40'
                    }`}
                  >
                    <div className="aspect-square rounded-lg relative overflow-hidden mb-2 bg-coffee-dark/5">
                      <Image src={preset.image} alt={preset.name} fill className="object-cover" />
                      <span className="absolute top-1 right-1 text-[9px] font-bold bg-coffee-dark text-gold px-1.5 py-0.5 rounded">
                        {preset.result.grade}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-coffee-dark line-clamp-1">{preset.name}</p>
                    <p className="text-[10px] text-coffee-text/60 line-clamp-1">{preset.origin}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: AI Analysis Result Output Dashboard (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <AnimatePresence mode="wait">
            {analysisResult ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-cream-surface rounded-3xl border border-border-subtle p-6 space-y-6 shadow-xl relative overflow-hidden"
              >
                {/* Premium Golden Badge Ribbon */}
                <div className="absolute top-0 right-0 bg-gold text-coffee-dark text-[10px] font-extrabold uppercase px-4 py-1 rounded-bl-xl tracking-wider shadow-sm flex items-center gap-1">
                  <ShieldCheck size={12} /> AI VERIFIED ANALYSIS
                </div>

                {/* Grade & Score Summary Banner */}
                <div className="flex items-center gap-4 border-b border-border-subtle pb-5 pt-2">
                  <div className="w-16 h-16 rounded-2xl bg-coffee-dark text-gold flex flex-col items-center justify-center shadow-lg border border-gold/30 flex-shrink-0">
                    <span className="text-xs font-bold uppercase text-cream-base/70">GRADE</span>
                    <span className="font-serif text-2xl font-extrabold leading-none">{analysisResult.grade}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-xl font-bold text-coffee-dark">{analysisResult.gradeTitle}</h3>
                    </div>
                    <p className="text-xs font-semibold text-terracotta mt-0.5">{analysisResult.commodityName}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs text-coffee-text/60 font-medium">Skor Keseluruhan:</span>
                      <span className="text-xs font-bold text-coffee-dark bg-gold/20 px-2 py-0.5 rounded-full border border-gold/30">
                        {analysisResult.score} / 100
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4 Core Indicators Metrics Grid */}
                <div>
                  <h4 className="text-xs font-bold text-coffee-text/50 uppercase tracking-wider mb-3">
                    Matriks Indikator Kualitas
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {/* Metric 1: Kematangan */}
                    <div className="bg-white p-3.5 rounded-2xl border border-border-subtle shadow-sm">
                      <div className="flex items-center justify-between text-xs text-coffee-text/60 mb-1">
                        <span>Kematangan</span>
                        <span className="font-bold text-coffee-dark">{analysisResult.ripenessPercent}%</span>
                      </div>
                      <div className="w-full bg-cream-base rounded-full h-2 overflow-hidden border border-border-subtle">
                        <div className="bg-green-600 h-full rounded-full" style={{ width: `${analysisResult.ripenessPercent}%` }} />
                      </div>
                      <span className="text-[10px] text-green-700 font-semibold block mt-1">Panen Optimum</span>
                    </div>

                    {/* Metric 2: Brix / Gula */}
                    <div className="bg-white p-3.5 rounded-2xl border border-border-subtle shadow-sm">
                      <div className="flex items-center justify-between text-xs text-coffee-text/60 mb-1">
                        <span>Indeks Brix / Aromatik</span>
                      </div>
                      <p className="text-sm font-bold text-coffee-dark">{analysisResult.brixValue}</p>
                      <span className="text-[10px] text-terracotta font-semibold block mt-1">Kadar Manis Tinggi</span>
                    </div>

                    {/* Metric 3: Defect Rate */}
                    <div className="bg-white p-3.5 rounded-2xl border border-border-subtle shadow-sm">
                      <div className="flex items-center justify-between text-xs text-coffee-text/60 mb-1">
                        <span>Cacat Permukaan</span>
                        <span className="font-bold text-coffee-dark">{analysisResult.defectRatePercent}%</span>
                      </div>
                      <div className="w-full bg-cream-base rounded-full h-2 overflow-hidden border border-border-subtle">
                        <div className="bg-amber-500 h-full rounded-full" style={{ width: `${analysisResult.defectRatePercent * 10}%` }} />
                      </div>
                      <span className="text-[10px] text-coffee-text/70 font-semibold block mt-1">Hampir Tanpa Cacah</span>
                    </div>

                    {/* Metric 4: Moisture */}
                    <div className="bg-white p-3.5 rounded-2xl border border-border-subtle shadow-sm">
                      <div className="flex items-center justify-between text-xs text-coffee-text/60 mb-1">
                        <span>Kadar Air (Moisture)</span>
                      </div>
                      <p className="text-sm font-bold text-coffee-dark">{analysisResult.moisturePercent}%</p>
                      <span className="text-[10px] text-blue-600 font-semibold block mt-1">Siap Kemas Ekspor</span>
                    </div>
                  </div>
                </div>

                {/* Commercial Price Estimation & Buyer Matching */}
                <div className="bg-gradient-to-br from-coffee-dark to-coffee-dark/95 text-cream-base p-4 rounded-2xl shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-cream-base/70 font-semibold flex items-center gap-1">
                      <TrendingUp size={14} className="text-gold" /> Est. Harga Pasar Flantara B2B
                    </span>
                    <span className="text-[10px] bg-terracotta/80 text-white font-bold px-2 py-0.5 rounded-full">
                      {analysisResult.priceDelta}
                    </span>
                  </div>
                  <p className="font-serif text-2xl font-extrabold text-gold">{analysisResult.marketPriceEst}</p>

                  <div className="pt-2 border-t border-white/10">
                    <p className="text-[11px] font-semibold text-cream-base/80 mb-1">Rekomendasi Pembeli Ideal:</p>
                    <ul className="space-y-1 text-xs text-cream-base/70">
                      {analysisResult.suggestedBuyers.map((buyer, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <CheckCircle2 size={12} className="text-gold flex-shrink-0" /> {buyer}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sensory Profile Bars */}
                <div>
                  <h4 className="text-xs font-bold text-coffee-text/50 uppercase tracking-wider mb-2">
                    Profil Sensorik AI
                  </h4>
                  <div className="space-y-2">
                    {analysisResult.sensoryProfile.map((s) => (
                      <div key={s.label} className="text-xs">
                        <div className="flex justify-between text-coffee-dark font-medium mb-0.5">
                          <span>{s.label}</span>
                          <span className="font-bold text-terracotta">{s.score}/100</span>
                        </div>
                        <div className="w-full bg-cream-base h-1.5 rounded-full overflow-hidden border border-border-subtle">
                          <div className="bg-terracotta h-full rounded-full" style={{ width: `${s.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Post-Harvest Actionable Advice */}
                <div className="bg-gold/10 border border-gold/30 p-4 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-coffee-dark flex items-center gap-1.5">
                    <Sparkles size={14} className="text-gold" /> Panduan Pasca-Panen & Trust Score
                  </h4>
                  <ul className="space-y-1 text-xs text-coffee-text/80 list-disc pl-4 leading-relaxed">
                    {analysisResult.postHarvestAdvice.map((advice, i) => (
                      <li key={i}>{advice}</li>
                    ))}
                  </ul>
                  <p className="text-[11px] font-semibold text-terracotta pt-1">
                    🎁 Bonus +{analysisResult.trustScoreBonus} Poin Farmer Trust Score saat listing dipublikasikan!
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="pt-2">
                  <Link
                    href="/farmer/products/new"
                    className="w-full py-3.5 rounded-xl bg-cta-primary hover:bg-cta-primary-hover text-white text-xs font-bold shadow-md flex items-center justify-center gap-2 transition-all"
                  >
                    <Plus size={16} /> Terapkan Hasil Analisis ke Listing Baru
                  </Link>
                </div>
              </motion.div>
            ) : (
              <div className="bg-cream-surface rounded-3xl border border-dashed border-border-medium p-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center mx-auto">
                  <Scan size={32} />
                </div>
                <h3 className="font-serif text-lg font-bold text-coffee-dark">Siap Memindai Hasil Panen</h3>
                <p className="text-xs text-coffee-text/60 leading-relaxed max-w-xs mx-auto">
                  Silakan jalankan pemindaian live kamera, upload foto produk, atau pilih sampel panen di sebelah kiri untuk melihat hasil analisis lengkap.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
