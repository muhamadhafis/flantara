'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  Sparkles,
  Package,
  User,
  Globe2,
  Plus,
  ShoppingBag,
  Camera,
  Grid,
  X,
  TrendingUp,
  BarChart3,
  CloudSun,
  Award,
  Layers,
  ChevronRight,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Extra Menu Item Interface
interface ExtraMenuItem {
  href: string;
  label: string;
  desc?: string;
  icon: any;
  badge?: string;
  badgeColor?: string;
}

export function BottomTabBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isFarmer = pathname.startsWith('/farmer/') || pathname === '/farmer';
  const isBuyer = pathname.startsWith('/buyer');

  // Main Bar Tabs — 100% Aligned with TopNavbar primary links
  const publicTabs = [
    { href: '/', label: 'Beranda', icon: Home },
    { href: '/explore', label: 'Jelajah', icon: Compass },
    { href: '/matcher', label: 'AI Match', icon: Sparkles, isCenter: true },
    { href: '/komoditas', label: 'Komoditas', icon: TrendingUp },
    { type: 'more', label: 'Lainnya', icon: Grid },
  ];

  const farmerTabs = [
    { href: '/farmer/dashboard', label: 'Dashboard', icon: Home },
    { href: '/farmer/orders', label: 'Pesanan', icon: ShoppingBag },
    { href: '/farmer/quality-scanner', label: 'Scan Produk', icon: Camera, isCenter: true },
    { href: '/farmer/products', label: 'Produk', icon: Package },
    { type: 'more', label: 'Lainnya', icon: Grid },
  ];

  const buyerTabs = [
    { href: '/buyer/dashboard', label: 'Dashboard', icon: Home },
    { href: '/explore', label: 'Katalog', icon: Compass },
    { href: '/matcher', label: 'AI Match', icon: Sparkles, isCenter: true },
    { href: '/buyer/orders', label: 'Pesanan', icon: ShoppingBag },
    { type: 'more', label: 'Lainnya', icon: Grid },
  ];

  // Extra Menus in Drawer Popup — Complete alignment with Navbar & Tools
  const publicExtraMenus: ExtraMenuItem[] = [
    { href: '/farmers', label: 'Direktori Petani Teruji', desc: 'Profil & sertifikasi kelayakan petani', icon: Award },
    { href: '/pre-order', label: 'Pre-Order Panen', desc: 'Pesan langsung komoditas sebelum panen', icon: Layers, badge: 'BARU', badgeColor: 'bg-emerald-600' },
    { href: '/tools/weather', label: 'Presisi Cuaca BMKG', desc: 'Prakiraan BMKG & kalender penjemuran', icon: CloudSun },
    { href: '/tools/benchmark', label: 'Benchmark Harga Wajar', desc: 'Kalkulator harga ekspor transparan', icon: BarChart3 },
    { href: '/tools/radar', label: 'Radar Tren Pasar Global', desc: 'Analisis permintaan pasar ekspor', icon: Globe2 },
    { href: '/about', label: 'Tentang Flantara', desc: 'Visi ekspor komoditas berkelanjutan', icon: Info },
    { href: '/auth/login', label: 'Masuk / Daftar Akun', desc: 'Akses portal Petani atau Pembeli', icon: User },
  ];

  const farmerExtraMenus: ExtraMenuItem[] = [
    { href: '/farmer/story', label: 'Generasi Cerita Kebun', desc: 'Tingkatkan nilai jual dengan narasi AI', icon: Sparkles, badge: 'AI', badgeColor: 'bg-terracotta' },
    { href: '/farmer/export-readiness', label: 'Kesiapan & Dokumen Ekspor', desc: 'Verifikasi Phytosanitary & Sertifikat', icon: Globe2 },
    { href: '/komoditas', label: 'Katalog Komoditas Ekspor', desc: 'Pantau harga & pergerakan komoditas ekspor', icon: TrendingUp, badge: 'HOT', badgeColor: 'bg-red-500' },
    { href: '/farmer/products/new', label: 'Tambah Produk Baru', desc: 'Daftarkan komoditas hasil panen baru', icon: Plus, badge: 'UTAMA', badgeColor: 'bg-emerald-600' },
    { href: '/tools/weather', label: 'Presisi Cuaca BMKG', desc: 'Prakiraan BMKG & kalender penjemuran', icon: CloudSun },
    { href: '/tools/benchmark', label: 'Benchmark Harga Wajar', desc: 'Kalkulator harga ekspor transparan', icon: BarChart3 },
  ];

  const buyerExtraMenus: ExtraMenuItem[] = [
    { href: '/komoditas', label: 'Direktori Komoditas Ekspor', desc: 'Pantau tren & kategori produk unggulan', icon: TrendingUp, badge: 'HOT', badgeColor: 'bg-red-500' },
    { href: '/farmers', label: 'Direktori Petani Terverifikasi', desc: 'Kontak & sertifikasi asal lahan', icon: Award },
    { href: '/pre-order', label: 'Buka Pre-Order Sourcing', desc: 'Kontrak panen eksklusif langsung', icon: Layers },
    { href: '/tools/radar', label: 'Radar Tren Pasar Global', desc: 'Analisis permintaan pasar internasional', icon: Globe2 },
    { href: '/tools/benchmark', label: 'Benchmark Harga Wajar', desc: 'Kalkulator harga acuan ekspor', icon: BarChart3 },
    { href: '/tools/weather', label: 'Presisi Cuaca & Panen', desc: 'Pantau cuaca wilayah perkebunan', icon: CloudSun },
  ];

  const activeTabs = isFarmer ? farmerTabs : isBuyer ? buyerTabs : publicTabs;
  const extraMenus = isFarmer ? farmerExtraMenus : isBuyer ? buyerExtraMenus : publicExtraMenus;
  const drawerTitle = isFarmer ? 'Navigasi Petani Flantara' : isBuyer ? 'Navigasi Pembeli Flantara' : 'Navigasi Flantara';

  return (
    <>
      {/* Bottom Bar Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-border-subtle safe-bottom shadow-lg"
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="flex items-end justify-around px-2 pt-1 pb-2">
          {activeTabs.map((tab) => {
            if (tab.type === 'more') {
              return (
                <button
                  key="more-button"
                  onClick={() => setIsOpen(true)}
                  className={cn(
                    'flex flex-col items-center min-w-[44px] min-h-[44px] justify-center py-1 transition-colors duration-200',
                    isOpen ? 'text-terracotta' : 'text-coffee-dark/60 hover:text-coffee-dark'
                  )}
                  aria-label="Tampilkan menu lainnya"
                >
                  <Grid size={22} strokeWidth={isOpen ? 2.5 : 1.8} />
                  <span className="text-[10px] mt-0.5 font-bold">Lainnya</span>
                </button>
              );
            }

            const isActive = tab.href === '/'
              ? pathname === '/'
              : pathname.startsWith(tab.href!);
            const Icon = tab.icon;

            if (tab.isCenter) {
              return (
                <Link
                  key={tab.href! + tab.label}
                  href={tab.href!}
                  className="flex flex-col items-center -mt-4"
                  aria-label={tab.label}
                >
                  <div
                    className={cn(
                      'flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-200',
                      isActive
                        ? 'bg-terracotta text-white scale-110 ring-4 ring-terracotta/20'
                        : 'bg-cta-primary text-white hover:bg-cta-primary-hover'
                    )}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <span
                    className={cn(
                      'text-[10px] mt-1 font-bold',
                      isActive ? 'text-terracotta' : 'text-coffee-dark/70'
                    )}
                  >
                    {tab.label}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={tab.href! + tab.label}
                href={tab.href!}
                className={cn(
                  'flex flex-col items-center min-w-[44px] min-h-[44px] justify-center py-1 transition-colors duration-200',
                  isActive ? 'text-terracotta' : 'text-coffee-dark/60 hover:text-coffee-dark'
                )}
                aria-label={tab.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                <span className="text-[10px] mt-0.5 font-bold">{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Universal Slide-Up Mobile Sheet Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-coffee-dark/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative z-10 bg-cream-base rounded-t-3xl border-t border-border-subtle shadow-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
            {/* Drawer Handle & Header */}
            <div className="p-4 pb-3 border-b border-border-subtle bg-white/80 backdrop-blur flex items-center justify-between sticky top-0 z-20">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-terracotta/10 text-terracotta">
                  <Grid size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-coffee-dark text-base">{drawerTitle}</h3>
                  <p className="text-xs text-coffee-dark/60">Navigasi seragam dengan Navbar Desktop</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-black/5 text-coffee-dark/60 hover:text-coffee-dark transition-colors"
                aria-label="Tutup menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu Items List */}
            <div className="p-4 space-y-2 overflow-y-auto max-h-[calc(85vh-80px)] pb-12">
              {extraMenus.map((item) => {
                const ItemIcon = item.icon;
                const isCurrent = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'group flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-200',
                      isCurrent
                        ? 'bg-terracotta/10 border-terracotta/40 text-terracotta shadow-sm'
                        : 'bg-white border-border-subtle text-coffee-dark hover:border-terracotta/30 hover:bg-gold/5'
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={cn(
                          'p-2.5 rounded-xl transition-colors',
                          isCurrent
                            ? 'bg-terracotta text-white'
                            : 'bg-cream-base text-coffee-dark/80 group-hover:bg-terracotta/10 group-hover:text-terracotta'
                        )}
                      >
                        <ItemIcon size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">{item.label}</span>
                          {item.badge && (
                            <span
                              className={cn(
                                'text-[9px] font-extrabold px-1.5 py-0.5 rounded-full text-white uppercase tracking-wider',
                                item.badgeColor || 'bg-terracotta'
                              )}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        {item.desc && (
                          <p className="text-xs text-coffee-dark/60 line-clamp-1 mt-0.5">{item.desc}</p>
                        )}
                      </div>
                    </div>

                    <ChevronRight
                      size={18}
                      className={cn(
                        'transition-transform duration-200 group-hover:translate-x-1',
                        isCurrent ? 'text-terracotta' : 'text-coffee-dark/40'
                      )}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
