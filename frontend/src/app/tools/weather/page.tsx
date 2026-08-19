'use client';

import { useState } from 'react';
import { CloudSun, Sun, CloudRain, Wind, Thermometer, Calendar, AlertTriangle, MapPin, Sparkles, RefreshCw } from 'lucide-react';
import Link from 'next/link';

const REGIONS_DATA: Record<string, any> = {
  'Malang, Jawa Timur': {
    temp: '26°C',
    condition: 'Cerah Berawan',
    humidity: '72%',
    wind: '12 km/jam',
    dryingIndex: 92,
    recommendation: 'Sangat Baik untuk Penjemuran Kakao & Biji Kopi di Luar Ruangan.',
    warning: null,
    forecast: [
      { day: 'Senin', temp: '27°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
      { day: 'Selasa', temp: '26°C', icon: CloudSun, condition: 'Cerah Berawan', drying: 'Baik' },
      { day: 'Rabu', temp: '25°C', icon: CloudRain, condition: 'Hujan Ringan Sore', drying: 'Sedang' },
      { day: 'Kamis', temp: '28°C', icon: Sun, condition: 'Cerah Terang', drying: 'Sangat Baik' },
      { day: 'Jumat', temp: '26°C', icon: CloudSun, condition: 'Berawan', drying: 'Baik' },
      { day: 'Sabtu', temp: '24°C', icon: CloudRain, condition: 'Hujan Sedang', drying: 'Gunakan Solardome' },
      { day: 'Minggu', temp: '27°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
    ],
  },
  'Toraja, Sulawesi Selatan': {
    temp: '23°C',
    condition: 'Berawan Dataran Tinggi',
    humidity: '80%',
    wind: '8 km/jam',
    dryingIndex: 84,
    recommendation: 'Gunakan Solardome / Rumah Pengering Kopi Jam 14.00 ke Atas.',
    warning: 'Potensi kabut tebal pagi hari dan hujan lokal singkat sore hari.',
    forecast: [
      { day: 'Senin', temp: '24°C', icon: CloudSun, condition: 'Berawan', drying: 'Baik' },
      { day: 'Selasa', temp: '23°C', icon: CloudRain, condition: 'Hujan Ringan', drying: 'Sedang' },
      { day: 'Rabu', temp: '24°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
      { day: 'Kamis', temp: '23°C', icon: CloudSun, condition: 'Cerah Berawan', drying: 'Baik' },
      { day: 'Jumat', temp: '22°C', icon: CloudRain, condition: 'Hujan Sedang', drying: 'Solardome' },
      { day: 'Sabtu', temp: '24°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
      { day: 'Minggu', temp: '23°C', icon: CloudSun, condition: 'Berawan', drying: 'Baik' },
    ],
  },
  'Berau, Kalimantan Timur': {
    temp: '29°C',
    condition: 'Cerah Tropis',
    humidity: '75%',
    wind: '14 km/jam',
    dryingIndex: 95,
    recommendation: 'Optimal Maksimal Fermentasi & Penjemuran Kakao Trinitario.',
    warning: null,
    forecast: [
      { day: 'Senin', temp: '30°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
      { day: 'Selasa', temp: '29°C', icon: Sun, condition: 'Cerah Terang', drying: 'Sangat Baik' },
      { day: 'Rabu', temp: '28°C', icon: CloudSun, condition: 'Cerah Berawan', drying: 'Baik' },
      { day: 'Kamis', temp: '30°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
      { day: 'Jumat', temp: '29°C', icon: CloudSun, condition: 'Cerah Berawan', drying: 'Baik' },
      { day: 'Sabtu', temp: '28°C', icon: CloudRain, condition: 'Hujan Ringan', drying: 'Sedang' },
      { day: 'Minggu', temp: '30°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
    ],
  },
  'Alor, NTT': {
    temp: '31°C',
    condition: 'Panas Kering',
    humidity: '65%',
    wind: '18 km/jam',
    dryingIndex: 98,
    recommendation: 'Kondisi Sempurna Penjemuran Polong Vanili Kering Kadar Air 20%.',
    warning: null,
    forecast: [
      { day: 'Senin', temp: '31°C', icon: Sun, condition: 'Terik', drying: 'Sangat Baik' },
      { day: 'Selasa', temp: '32°C', icon: Sun, condition: 'Terik', drying: 'Sangat Baik' },
      { day: 'Rabu', temp: '31°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
      { day: 'Kamis', temp: '30°C', icon: CloudSun, condition: 'Cerah Berawan', drying: 'Sangat Baik' },
      { day: 'Jumat', temp: '31°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
      { day: 'Sabtu', temp: '32°C', icon: Sun, condition: 'Terik', drying: 'Sangat Baik' },
      { day: 'Minggu', temp: '31°C', icon: Sun, condition: 'Cerah', drying: 'Sangat Baik' },
    ],
  },
};

export default function WeatherToolPage() {
  const [selectedRegion, setSelectedRegion] = useState('Malang, Jawa Timur');
  const region = REGIONS_DATA[selectedRegion] || REGIONS_DATA['Malang, Jawa Timur'];

  return (
    <div className="bg-cream-base min-h-screen pb-24">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-b from-coffee-dark via-coffee-dark/95 to-cream-base text-cream-base pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <CloudSun size={14} />
            BMKG Live Data Integration
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream-base">
            Presisi Cuaca & Kalender Jemur
          </h1>
          <p className="text-cream-base/80 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Prakiraan mikroiklim wilayah perkebunan komoditas Flantara untuk optimasi kadar air penjemuran kakao, vanili, dan kopi pasca panen.
          </p>

          {/* Region Selector */}
          <div className="mt-6 flex flex-wrap gap-2">
            {Object.keys(REGIONS_DATA).map((regName) => (
              <button
                key={regName}
                onClick={() => setSelectedRegion(regName)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedRegion === regName
                    ? 'bg-terracotta text-white shadow-md'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <MapPin size={14} />
                {regName}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Weather Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6">
        {/* Today's Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Current Weather Card */}
          <div className="bg-white rounded-3xl p-6 border border-border-subtle shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-coffee-dark/60 mb-2">
                <span>CUACA HARI INI</span>
                <span className="flex items-center gap-1 text-emerald-600">
                  <RefreshCw size={12} className="animate-spin" /> Live BMKG
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-coffee-dark">{selectedRegion}</h2>
              <div className="flex items-center gap-4 my-4">
                <Sun size={48} className="text-gold" />
                <div>
                  <div className="font-serif text-4xl font-extrabold text-coffee-dark">{region.temp}</div>
                  <div className="text-xs font-semibold text-coffee-dark/70">{region.condition}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border-subtle text-xs">
              <div className="flex items-center gap-2 bg-cream-base p-2.5 rounded-xl">
                <Wind size={16} className="text-terracotta" />
                <div>
                  <div className="text-coffee-dark/50 text-[10px]">Angin</div>
                  <div className="font-bold text-coffee-dark">{region.wind}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-cream-base p-2.5 rounded-xl">
                <Thermometer size={16} className="text-terracotta" />
                <div>
                  <div className="text-coffee-dark/50 text-[10px]">Kelembaban</div>
                  <div className="font-bold text-coffee-dark">{region.humidity}</div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Drying Index Card */}
          <div className="bg-white rounded-3xl p-6 border border-border-subtle shadow-md flex flex-col justify-between md:col-span-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-terracotta mb-2">
                <Sparkles size={14} /> FLANTARA HARVEST DRYING INDEX (AI)
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-3xl font-extrabold text-coffee-dark">
                    Indeks Penjemuran: <span className="text-emerald-600">{region.dryingIndex}%</span>
                  </h3>
                  <p className="text-xs text-coffee-dark/70 mt-1 max-w-xl">
                    {region.recommendation}
                  </p>
                </div>
              </div>

              {region.warning && (
                <div className="mt-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2 font-medium">
                  <AlertTriangle size={18} className="shrink-0 text-amber-600" />
                  <span>Peringatan Cuaca: {region.warning}</span>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-6 pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-coffee-dark/60 font-medium">
                Dapat menurunkan masa jemur kakao hingga <strong>1.5 hari lebih cepat</strong>
              </span>
              <Link
                href="/farmer/quality-scanner"
                className="px-4 py-2 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
              >
                <Sparkles size={14} /> Scan Kualitas Kadar Air
              </Link>
            </div>
          </div>
        </div>

        {/* 7-Day Forecast Grid */}
        <div className="bg-white rounded-3xl p-6 border border-border-subtle shadow-md">
          <h3 className="font-serif text-xl font-bold text-coffee-dark mb-4 flex items-center gap-2">
            <Calendar size={20} className="text-terracotta" />
            Prakiraan Cuaca 7 Hari Ke Depan
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {region.forecast.map((item: any, i: number) => {
              const ForecastIcon = item.icon;
              return (
                <div
                  key={i}
                  className={`p-3.5 rounded-2xl border text-center transition-all ${
                    i === 0
                      ? 'bg-terracotta/10 border-terracotta/40 shadow-sm'
                      : 'bg-cream-base/50 border-border-subtle'
                  }`}
                >
                  <div className="text-xs font-bold text-coffee-dark">{item.day}</div>
                  <div className="my-2 flex justify-center">
                    <ForecastIcon size={28} className={i === 0 ? 'text-terracotta' : 'text-gold'} />
                  </div>
                  <div className="text-sm font-extrabold text-coffee-dark">{item.temp}</div>
                  <div className="text-[10px] text-coffee-dark/60 line-clamp-1 mt-0.5">{item.condition}</div>
                  <span className={`inline-block mt-2 text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                    item.drying === 'Sangat Baik'
                      ? 'bg-emerald-100 text-emerald-800'
                      : item.drying === 'Baik'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.drying}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
