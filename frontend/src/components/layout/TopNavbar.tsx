'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Globe, User, Plus, Sparkles, ShieldCheck, ArrowRight, LogOut, Package, ShoppingBag, CloudSun, BarChart3, TrendingUp } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/utils';
import { useLocale } from '@/components/LocaleProvider';
import { authApi } from '@/lib/api';

export function TopNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { locale, toggleLocale, strings } = useLocale();

  const publicNavLinks = [
    { href: '/', label: strings.nav.home },
    { href: '/explore', label: strings.nav.explore },
    { href: '/farmers', label: strings.nav.farmers },
    { href: '/komoditas', label: strings.nav.spotlights },
    { href: '/tools/weather', label: 'Cuaca BMKG' },
    { href: '/tools/benchmark', label: 'Benchmark' },
    { href: '/about', label: strings.nav.about },
  ];

  const farmerNavLinks = [
    { href: '/farmer/dashboard', label: 'Dashboard' },
    { href: '/farmer/orders', label: 'Pesanan' },
    { href: '/farmer/products', label: 'Produk' },
    { href: '/farmer/story', label: 'AI Story' },
    { href: '/farmer/export-readiness', label: 'Ekspor' },
    { href: '/tools/weather', label: 'Cuaca' },
    { href: '/tools/benchmark', label: 'Benchmark' },
  ];

  const buyerNavLinks = [
    { href: '/buyer/dashboard', label: strings.nav.buyerDashboard },
    { href: '/buyer/orders', label: 'Pesanan Saya' },
    { href: '/explore', label: strings.nav.buyerExplore },
    { href: '/komoditas', label: 'Komoditas' },
    { href: '/tools/radar', label: 'Radar Tren' },
    { href: '/tools/benchmark', label: 'Benchmark' },
  ];

  const isFarmerPath = pathname.startsWith('/farmer/') || pathname === '/farmer';
  const isBuyerPath = pathname.startsWith('/buyer');

  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const user = authApi.getUser();
    if (user) {
      setUserRole(user.role);
      setUserName(user.name);
    } else {
      setUserRole(null);
      setUserName('');
    }
    setIsMounted(true);
  }, [pathname]);

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const isFarmer = isMounted ? userRole === 'PETANI' : isFarmerPath;
  const isBuyer = isMounted ? userRole === 'PEMBELI' : isBuyerPath;

  const activeNavLinks = isFarmer
    ? farmerNavLinks
    : isBuyer
    ? buyerNavLinks
    : publicNavLinks;

  return (
    <header className="hidden md:block sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border-subtle shadow-xs">
      <nav className="editorial-container flex items-center justify-between h-16">
        {/* Logo & Portal Badge */}
        <div className="flex items-center gap-4">
          <Logo size="md" />

          {isFarmer && (
            <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/10 border border-terracotta/20 text-terracotta text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={14} />
              Farmer Portal
            </span>
          )}

          {isBuyer && (
            <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-coffee-dark text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} className="text-gold" />
              Culinary Buyer
            </span>
          )}
        </div>

        {/* Dynamic Context Navigation Links */}
        <div className="flex items-center gap-3 lg:gap-5">
          {activeNavLinks.map((link) => {
            const isActive = link.href === '/'
              ? pathname === '/'
              : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href + link.label}
                href={link.href}
                className={cn(
                  'relative py-1 text-xs lg:text-sm font-semibold transition-colors duration-200 hover:text-terracotta flex items-center',
                  isActive ? 'text-terracotta font-bold' : 'text-coffee-dark/80'
                )}
              >
                <span suppressHydrationWarning>{link.label}</span>
                {isActive && (
                  <span className="absolute -bottom-1 inset-x-0 h-0.5 bg-terracotta rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Dynamic Right Section */}
        <div className="flex items-center gap-3">
          {/* Smart Search Toggle */}
          <>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={`p-2 rounded-xl transition-colors ${
                searchOpen 
                  ? 'text-terracotta bg-terracotta/10' 
                  : 'text-coffee-dark hover:text-terracotta hover:bg-cream-surface'
              }`}
              aria-label="Toggle search"
            >
              <Search size={18} />
            </button>
            
            {/* Search Popup */}
            {searchOpen && (
              <div className="fixed top-[4.5rem] right-4 md:right-8 w-80 bg-white rounded-2xl shadow-card border border-border-subtle p-3 z-50">
                <div className="relative">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-terracotta"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && searchQuery.trim()) {
                        router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }
                    }}
                    placeholder={
                      isFarmer
                        ? strings.nav.searchPlaceholderFarmer
                        : strings.nav.searchPlaceholder
                    }
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-border-subtle bg-cream-surface text-sm text-coffee-text placeholder:text-coffee-text/40 focus:outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta transition-all"
                    autoFocus
                  />
                </div>
              </div>
            )}
          </>

          {/* Farmer Specific Action Button */}
          {isFarmer && (
            <>
              <div className="h-4 w-px bg-border-subtle hidden md:block" />
              <Link
                href="/farmer/dashboard"
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-cream-surface border border-border-subtle text-xs font-bold text-coffee-dark hover:border-terracotta transition-colors"
                title="Profile & Dashboard"
              >
                <div suppressHydrationWarning className="w-6 h-6 rounded-full bg-terracotta/20 flex items-center justify-center text-[10px] font-bold text-terracotta">
                  {isMounted && userName ? getInitials(userName) : 'BS'}
                </div>
                <span suppressHydrationWarning className="hidden md:inline">{isMounted && userName ? userName : 'Bu Sari'}</span>
              </Link>
              <button
                onClick={() => {
                  import('@/lib/api/auth').then(({ authApi }) => {
                    authApi.logout();
                    window.location.href = '/';
                  });
                }}
                className="p-2 text-coffee-text/40 hover:text-coffee-dark transition-colors"
                title="Keluar"
              >
                <LogOut size={16} />
              </button>
            </>
          )}

          {/* Buyer Specific Action Button */}
          {isBuyer && (
            <>
              <Link
                href="/matcher"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold text-coffee-dark text-xs font-bold hover:bg-gold/90 transition-colors shadow-xs"
              >
                <Sparkles size={14} />
                AI Matcher
              </Link>
              <div className="h-4 w-px bg-border-subtle" />
              <Link
                href="/buyer/dashboard"
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-cream-surface border border-border-subtle text-xs font-bold text-coffee-dark hover:border-terracotta transition-colors"
                title="Profile & Dashboard"
              >
                <div suppressHydrationWarning className="w-6 h-6 rounded-full bg-gold/30 flex items-center justify-center text-[10px] font-bold text-coffee-dark">
                  {isMounted && userName ? getInitials(userName) : 'DP'}
                </div>
                <span suppressHydrationWarning className="hidden md:inline">{isMounted && userName ? userName : 'Chef Dian'}</span>
              </Link>
              <button
                onClick={() => {
                  import('@/lib/api/auth').then(({ authApi }) => {
                    authApi.logout();
                    window.location.href = '/';
                  });
                }}
                className="p-2 text-coffee-text/40 hover:text-coffee-dark transition-colors"
                title="Keluar"
              >
                <LogOut size={16} />
              </button>
            </>
          )}

          {/* Public Guest Auth Buttons */}
          {!isFarmer && !isBuyer && (
            <>
              {/* Language Switcher */}
              <button
                onClick={toggleLocale}
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-border-subtle text-coffee-dark hover:border-terracotta hover:text-terracotta transition-colors"
                aria-label={strings.nav.languageSwitchAria}
              >
                <Globe size={14} />
                <span>{strings.nav.languageButton}</span>
              </button>

              <Link
                href="/auth/login"
                className="text-sm font-semibold text-coffee-dark hover:text-terracotta transition-colors px-2"
              >
                {strings.nav.login}
              </Link>
              <Link
                href="/auth/register"
                className="text-sm font-semibold px-4 py-2 rounded-xl bg-cta-primary text-cream-base hover:bg-cta-primary-hover transition-colors shadow-xs"
              >
                {strings.nav.register}
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
