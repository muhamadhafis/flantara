'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera, Upload, ArrowLeft, Sparkles, CheckCircle2, ShieldCheck,
  RefreshCw, Award, TrendingUp, AlertTriangle, ChevronRight, Zap,
  FileText, Cpu, Scan, Eye, Flame, Layers, Tag, ExternalLink, Plus, X
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface QualityAnalysisResult {
  commodityName: string;
  grade: 'AAA' | 'AA' | 'A' | 'B' | 'REJECT';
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
  status?: string;
  details?: { label: string; confidence: number }[];
}

const SAMPLE_PRESETS: { id: string; name: string; origin: string; image: string; result: QualityAnalysisResult }[] = [
  {
    id: 'anggur',
    name: 'Anggur Merah Premium',
    origin: 'Probolinggo, Jawa Timur',
    image: '/images/samples/Anggur.jpg',
    result: {
      commodityName: 'Anggur Merah Premium (Red Globe)',
      grade: 'AAA',
      gradeTitle: 'Super Premium Fresh Fruit Grade',
      score: 95,
      ripenessPercent: 93,
      brixValue: '19.2° Brix',
      defectRatePercent: 0.5,
      moisturePercent: 81.0,
      marketPriceEst: 'Rp 85.000 / kg',
      priceDelta: '+20% di atas rata-rata pasar lokal',
      suggestedBuyers: [
        'Supermarket Modern Premium Jakarta',
        'Distributor Buah Segar Internasional',
        'Flantara Escrow B2B Buyer'
      ],
      sensoryProfile: [
        { label: 'Sweetness Index', score: 94 },
        { label: 'Skin Firmness', score: 91 },
        { label: 'Juice Content', score: 93 },
        { label: 'Color Uniformity', score: 96 }
      ],
      defectsDetected: [
        { name: 'Bercak Kulit Minor (Skin Spot)', severity: 'low', area: '< 0.5%' }
      ],
      postHarvestAdvice: [
        'Simpan pada suhu 0°C - 2°C dengan kelembaban 90-95% untuk memperpanjang masa simpan hingga 8 minggu.',
        'Hindari pencucian sebelum penyimpanan untuk menjaga lapisan lilin alami buah.'
      ],
      trustScoreBonus: 15,
      imagePreview: '/images/samples/Anggur.jpg'
    }
  },
  {
    id: 'apel',
    name: 'Apel Malang Premium',
    origin: 'Batu, Jawa Timur',
    image: '/images/samples/Apel.jpg',
    result: {
      commodityName: 'Apel Malang Merah (Anna Variety)',
      grade: 'AA',
      gradeTitle: 'Premium Domestic Fresh Grade',
      score: 89,
      ripenessPercent: 88,
      brixValue: '14.5° Brix',
      defectRatePercent: 1.2,
      moisturePercent: 84.0,
      marketPriceEst: 'Rp 45.000 / kg',
      priceDelta: '+12% di atas harga pasar Malang',
      suggestedBuyers: [
        'Ritel Supermarket Modern Jawa Timur',
        'Industri Jus Buah Premium',
        'Katering Hotel Bintang 4-5'
      ],
      sensoryProfile: [
        { label: 'Crunchiness', score: 87 },
        { label: 'Sweet-Tart Balance', score: 85 },
        { label: 'Aroma Freshness', score: 90 },
        { label: 'Skin Color Intensity', score: 88 }
      ],
      defectsDetected: [
        { name: 'Memar Ringan (Bruise)', severity: 'low', area: '1.0%' },
        { name: 'Bercak Kecil (Minor Spot)', severity: 'low', area: '0.2%' }
      ],
      postHarvestAdvice: [
        'Lakukan pre-cooling segera setelah panen untuk menjaga tekstur renyah.',
        'Gunakan kemasan berlubang ventilasi untuk sirkulasi udara optimal selama distribusi.'
      ],
      trustScoreBonus: 10,
      imagePreview: '/images/samples/Apel.jpg'
    }
  },
  {
    id: 'pisang',
    name: 'Pisang Cavendish Ekspor',
    origin: 'Lampung, Sumatera Selatan',
    image: '/images/samples/Pisang.jpg',
    result: {
      commodityName: 'Pisang Cavendish Super (Export Quality)',
      grade: 'AAA',
      gradeTitle: 'Export Grade (Japan & Middle East Standard)',
      score: 94,
      ripenessPercent: 75,
      brixValue: '16.8° Brix',
      defectRatePercent: 0.8,
      moisturePercent: 74.5,
      marketPriceEst: 'Rp 32.000 / kg',
      priceDelta: '+28% di atas harga pasaran lokal',
      suggestedBuyers: [
        'Importir Buah Segar Jepang (Tokyo)',
        'Distributor Supermarket Dubai',
        'Eksportir Buah Tropis Nasional'
      ],
      sensoryProfile: [
        { label: 'Sweetness Development', score: 92 },
        { label: 'Flesh Firmness', score: 95 },
        { label: 'Peel Color Uniformity', score: 93 },
        { label: 'Aroma Maturity', score: 88 }
      ],
      defectsDetected: [
        { name: 'Goresan Kulit Tipis (Surface Scratch)', severity: 'low', area: '0.5%' }
      ],
      postHarvestAdvice: [
        'Panen pada tingkat kematangan 75% (warna hijau-kuning) untuk daya tahan pengiriman laut.',
        'Gunakan kemasan karton berlapis etilen absorber untuk mengontrol pematangan selama transit.'
      ],
      trustScoreBonus: 15,
      imagePreview: '/images/samples/Pisang.jpg'
    }
  },
  {
    id: 'stroberi',
    name: 'Stroberi Organik Lembang',
    origin: 'Lembang, Jawa Barat',
    image: '/images/samples/Stroberi.jpg',
    result: {
      commodityName: 'Stroberi Organik Lembang (Festival Variety)',
      grade: 'AAA',
      gradeTitle: 'Premium Organic Gourmet Grade',
      score: 97,
      ripenessPercent: 96,
      brixValue: '11.2° Brix',
      defectRatePercent: 0.3,
      moisturePercent: 91.0,
      marketPriceEst: 'Rp 120.000 / kg',
      priceDelta: '+30% di atas harga pasar buah Bandung',
      suggestedBuyers: [
        'Pastry Chef Hotel Bintang 5 Jakarta',
        'Toko Kue & Dessert Premium',
        'Distributor Horeka Buah Segar'
      ],
      sensoryProfile: [
        { label: 'Sweetness & Aroma', score: 96 },
        { label: 'Juiciness', score: 95 },
        { label: 'Color Vibrancy (Red Index)', score: 98 },
        { label: 'Flesh Firmness', score: 93 }
      ],
      defectsDetected: [
        { name: 'Jamur Permukaan (Botrytis)', severity: 'low', area: '0.1%' }
      ],
      postHarvestAdvice: [
        'Simpan pada suhu 1°C - 4°C dan jangan dicuci sebelum siap dikonsumsi.',
        'Kemas dalam wadah clamshell berlubang untuk menjaga ventilasi dan mencegah kelembaban berlebih.'
      ],
      trustScoreBonus: 20,
      imagePreview: '/images/samples/Stroberi.jpg'
    }
  }
];


export default function QualityScannerPage() {
  const [inputMode, setInputMode] = useState<'camera' | 'upload' | 'preset'>('camera');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('anggur');
  
  // Scanning State
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanLog, setScanLog] = useState<string>('');
  
  // Result Output State
  const [analysisResult, setAnalysisResult] = useState<QualityAnalysisResult | null>(null);

  // Cropper State
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [originalImageForCrop, setOriginalImageForCrop] = useState<string | null>(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropOffset, setCropOffset] = useState({ x: 0, y: 0 });
  const [baseDimensions, setBaseDimensions] = useState({ w: 400, h: 300 });
  const [isCroppingImage, setIsCroppingImage] = useState(false);

  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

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
        runAIScanningProcess(dataUrl);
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
        setOriginalImageForCrop(resultUrl);
        setIsCropModalOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  // Image crop setup effect
  useEffect(() => {
    if (!originalImageForCrop) return;
    const img = new window.Image();
    img.onload = () => {
      const wOrig = img.naturalWidth;
      const hOrig = img.naturalHeight;
      const imgRatio = wOrig / hOrig;
      const targetRatio = 4 / 3;

      let w = 400;
      let h = 300;

      if (imgRatio > targetRatio) {
        h = 300;
        w = 300 * imgRatio;
      } else {
        w = 400;
        h = 400 / imgRatio;
      }
      setBaseDimensions({ w, h });
      setCropZoom(1);
      setCropOffset({ x: 0, y: 0 });
    };
    img.src = originalImageForCrop;
  }, [originalImageForCrop]);

  const handleCropMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    isDraggingRef.current = true;
    dragStartRef.current = {
      x: e.clientX - cropOffset.x,
      y: e.clientY - cropOffset.y,
    };
  };

  const handleCropMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    setCropOffset({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleCropMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  const handleCropTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    isDraggingRef.current = true;
    dragStartRef.current = {
      x: e.touches[0].clientX - cropOffset.x,
      y: e.touches[0].clientY - cropOffset.y,
    };
  };

  const handleCropTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || e.touches.length !== 1) return;
    setCropOffset({
      x: e.touches[0].clientX - dragStartRef.current.x,
      y: e.touches[0].clientY - dragStartRef.current.y,
    });
  };

  const handleCropTouchEnd = () => {
    isDraggingRef.current = false;
  };

  const handleCropComplete = () => {
    if (!originalImageForCrop) return;
    setIsCroppingImage(true);

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 600;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Clear background
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, 800, 600);

        const scaleRatio = 800 / 400;
        const dw = baseDimensions.w * cropZoom * scaleRatio;
        const dh = baseDimensions.h * cropZoom * scaleRatio;
        const dx = (800 / 2) + (cropOffset.x * scaleRatio) - (dw / 2);
        const dy = (600 / 2) + (cropOffset.y * scaleRatio) - (dh / 2);

        ctx.drawImage(img, dx, dy, dw, dh);

        const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.95);
        setUploadedImage(croppedDataUrl);
        setIsCropModalOpen(false);
        runAIScanningProcess(croppedDataUrl);
      }
      setIsCroppingImage(false);
    };
    img.src = originalImageForCrop;
  };

  // Select Sample Preset
  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    const preset = SAMPLE_PRESETS.find((p) => p.id === presetId) || SAMPLE_PRESETS[0];
    setUploadedImage(preset.image);
    runAIScanningProcess(preset.image);
  };

  // Simulated AI Laser Scanning Animation
  const runAIScanningProcess = async (imgUrl: string) => {
    setIsScanning(true);
    setScanProgress(0);
    setAnalysisResult(null);

    const logs = [
      'Menghubungkan ke Flantara Vision Engine...',
      'Mendeteksi area permukaan buah & blemish...',
      'Memproses model YOLO...'
    ];
    setScanLog(logs[0]);

    try {
      setScanProgress(30);
      const apiUrl = process.env.NEXT_PUBLIC_AI_SERVICE_URL || 'http://localhost:8000';
      const res = await fetch(`${apiUrl}/farmer/quality-scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imgUrl })
      });
      setScanProgress(70);
      setScanLog(logs[2]);
      
      const data = await res.json();
      setScanProgress(100);
      
      setTimeout(() => {
        setIsScanning(false);
        if (data.success) {
          setAnalysisResult({ imagePreview: imgUrl, ...data.result });
          if (data.result.grade === "REJECT") {
             toast.error(`Gagal: ${data.result.status}`);
          } else {
             toast.success(`Pemindaian Selesai! Grade ${data.result.grade} terdeteksi.`, { icon: 'âœ¨' });
          }
        } else {
          toast.error('Gagal memproses gambar');
        }
      }, 500);

    } catch (err) {
      setIsScanning(false);
      toast.error('Terjadi kesalahan saat menghubungi server AI');
    }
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
                {analysisResult?.imagePreview ? (
                  <Image
                    src={analysisResult.imagePreview}
                    alt="Hasil Analisis"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    <canvas ref={canvasRef} className="hidden" />
                  </>
                )}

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
                    src={analysisResult?.imagePreview || uploadedImage}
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

                {/* Quality Pass/Fail Status */}
                <div className={`p-4 rounded-2xl border-2 flex items-center gap-4 ${analysisResult.grade === 'REJECT' ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${analysisResult.grade === 'REJECT' ? 'bg-red-100' : 'bg-green-100'}`}>
                    {analysisResult.grade === 'REJECT'
                      ? <AlertTriangle size={28} className="text-red-500" />
                      : <CheckCircle2 size={28} className="text-green-600" />
                    }
                  </div>
                  <div>
                    <p className={`text-base font-extrabold ${analysisResult.grade === 'REJECT' ? 'text-red-600' : 'text-green-700'}`}>
                      {analysisResult.grade === 'REJECT' ? 'Tidak Memenuhi Kualifikasi' : 'Lolos Uji Kualitas'}
                    </p>
                    <p className="text-xs text-coffee-text/70 mt-0.5">{analysisResult.status}</p>
                  </div>
                </div>

                {/* Detection Detail from YOLO */}
                {analysisResult.details && analysisResult.details.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-coffee-text/50 uppercase tracking-wider mb-3">
                      Detail Deteksi AI (YOLO)
                    </h4>
                    <div className="space-y-2">
                      {analysisResult.details!.map((d, i) => {
                        const isRotten = d.label.toLowerCase().includes('rotten');
                        return (
                          <div key={i} className={`flex items-center justify-between px-3 py-2.5 rounded-xl border ${isRotten ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${isRotten ? 'bg-red-500' : 'bg-green-500'}`} />
                              <span className="text-xs font-semibold text-coffee-dark capitalize">{d.label}</span>
                            </div>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isRotten ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>
                              {(d.confidence * 100).toFixed(1)}%
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Advice */}
                {analysisResult.postHarvestAdvice && analysisResult.postHarvestAdvice.length > 0 && (
                  <div className="bg-gold/10 border border-gold/30 p-4 rounded-2xl space-y-2">
                    <h4 className="text-xs font-bold text-coffee-dark flex items-center gap-1.5">
                      <Sparkles size={14} className="text-gold" /> Rekomendasi Tindakan
                    </h4>
                    <ul className="space-y-1 text-xs text-coffee-text/80 list-disc pl-4 leading-relaxed">
                      {analysisResult.postHarvestAdvice.map((advice, i) => (
                        <li key={i}>{advice}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Action Button */}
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
      {/* ── IMAGE CROP MODAL ─────────────────────────────────── */}
      {isCropModalOpen && originalImageForCrop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with Blur */}
          <div 
            className="absolute inset-0 bg-coffee-dark/85 backdrop-blur-md"
            onClick={() => !isCroppingImage && setIsCropModalOpen(false)}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-lg bg-cream-base rounded-3xl shadow-2xl overflow-hidden border border-border-subtle z-10 flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-border-subtle bg-cream-surface bg-cream-surface/90">
              <div className="flex items-center gap-2">
                <Scan size={18} className="text-terracotta" />
                <h3 className="font-serif text-lg font-bold text-coffee-dark">Sesuaikan Ukuran Gambar</h3>
              </div>
              <button 
                onClick={() => !isCroppingImage && setIsCropModalOpen(false)}
                className="p-1.5 text-coffee-text/60 hover:text-terracotta transition-colors rounded-full hover:bg-terracotta/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Content / Cropper Viewport */}
            <div className="p-6 flex flex-col items-center justify-center bg-coffee-dark/5 select-none">
              <p className="text-xs text-coffee-text/60 mb-4 text-center max-w-sm">
                Geser gambar dengan mouse/jari Anda, dan gunakan slider di bawah untuk menyesuaikan zoom agar pas dengan bingkai.
              </p>

              {/* Viewport Frame (4:3 ratio) */}
              <div 
                className="w-full max-w-[400px] aspect-[4/3] bg-black rounded-2xl overflow-hidden relative border-4 border-white shadow-inner cursor-move touch-none"
                onMouseDown={handleCropMouseDown}
                onMouseMove={handleCropMouseMove}
                onMouseUp={handleCropMouseUpOrLeave}
                onMouseLeave={handleCropMouseUpOrLeave}
                onTouchStart={handleCropTouchStart}
                onTouchMove={handleCropTouchMove}
                onTouchEnd={handleCropTouchEnd}
              >
                {/* Image under viewport */}
                <img
                  src={originalImageForCrop}
                  alt="Crop Preview"
                  draggable={false}
                  style={{
                    position: 'absolute',
                    width: `${baseDimensions.w}px`,
                    height: `${baseDimensions.h}px`,
                    left: '50%',
                    top: '50%',
                    transform: `translate(-50%, -50%) translate(${cropOffset.x}px, ${cropOffset.y}px) scale(${cropZoom})`,
                    transformOrigin: 'center center',
                    cursor: 'move',
                    userSelect: 'none',
                    maxWidth: 'none',
                  }}
                />

                {/* Viewfinder Overlay Guidelines */}
                <div className="absolute inset-0 pointer-events-none border border-white/30 rounded-xl flex items-center justify-center">
                  <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
                    <div className="border-r border-b border-white/20" />
                    <div className="border-r border-b border-white/20" />
                    <div className="border-b border-white/20" />
                    <div className="border-r border-b border-white/20" />
                    <div className="border-r border-b border-white/20" />
                    <div className="border-b border-white/20" />
                    <div className="border-r border-white/20" />
                    <div className="border-r border-white/20" />
                    <div />
                  </div>
                  {/* Grid corners */}
                  <div className="absolute -top-0.5 -left-0.5 w-4 h-4 border-t-2 border-l-2 border-gold" />
                  <div className="absolute -top-0.5 -right-0.5 w-4 h-4 border-t-2 border-r-2 border-gold" />
                  <div className="absolute -bottom-0.5 -left-0.5 w-4 h-4 border-b-2 border-l-2 border-gold" />
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 border-b-2 border-r-2 border-gold" />
                </div>
              </div>

              {/* Zoom Controls */}
              <div className="w-full max-w-[400px] mt-6 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-coffee-dark">
                  <span>Perbesar/Kecil (Zoom)</span>
                  <span className="font-mono text-terracotta bg-terracotta/10 px-2.5 py-0.5 rounded-full">
                    {cropZoom.toFixed(2)}x
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setCropZoom(z => Math.max(1, z - 0.1))}
                    className="w-8 h-8 rounded-lg bg-cream-surface hover:bg-cream-base border border-border-subtle flex items-center justify-center font-bold text-coffee-dark hover:text-terracotta transition-colors shadow-sm"
                  >
                    -
                  </button>
                  <input
                    type="range"
                    min="1"
                    max="3"
                    step="0.01"
                    value={cropZoom}
                    onChange={(e) => setCropZoom(parseFloat(e.target.value))}
                    className="flex-1 accent-terracotta h-1.5 bg-border-medium rounded-lg appearance-none cursor-pointer"
                  />
                  <button
                    onClick={() => setCropZoom(z => Math.min(3, z + 0.1))}
                    className="w-8 h-8 rounded-lg bg-cream-surface hover:bg-cream-base border border-border-subtle flex items-center justify-center font-bold text-coffee-dark hover:text-terracotta transition-colors shadow-sm"
                  >
                    +
                  </button>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => {
                      setCropZoom(1);
                      setCropOffset({ x: 0, y: 0 });
                    }}
                    className="text-xs font-semibold text-coffee-text/50 hover:text-terracotta transition-colors"
                  >
                    Reset Posisi & Zoom
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-border-subtle bg-cream-surface flex gap-3">
              <button
                onClick={() => setIsCropModalOpen(false)}
                disabled={isCroppingImage}
                className="flex-1 py-3 rounded-xl border border-border-medium text-coffee-dark font-semibold text-xs hover:bg-cream-base transition-colors disabled:opacity-50"
              >
                Batal
              </button>
              <button
                onClick={handleCropComplete}
                disabled={isCroppingImage}
                className="flex-1 py-3 rounded-xl bg-cta-primary text-cream-base font-bold text-xs hover:bg-cta-primary-hover shadow-md transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isCroppingImage ? (
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  <>
                    <Sparkles size={14} className="text-gold animate-pulse" />
                    <span>Selesai & Pindai AI</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
