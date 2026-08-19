'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Search, X, LogOut, User as UserIcon } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { useLocale } from '@/components/LocaleProvider';
import { authApi } from '@/lib/api/auth';
import toast from 'react-hot-toast';

export function MobileHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { strings } = useLocale();

  useEffect(() => {
    setIsMounted(true);
    const token = typeof window !== 'undefined' ? localStorage.getItem('flantara_token') : null;
    setHasToken(!!token);
  }, [pathname]);

  const isUserArea = pathname.startsWith('/farmer') || pathname.startsWith('/buyer') || hasToken;

  const handleLogout = () => {
    authApi.logout();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('flantara_token');
      localStorage.removeItem('flantara_user');
    }
    toast.success('Berhasil keluar dari akun');
    router.push('/auth/login');
  };

  return (
    <header className="md:hidden sticky top-0 z-50 bg-cream-base/95 backdrop-blur-sm border-b border-border-subtle shadow-xs">
      <div className="flex items-center justify-between px-3 h-14">
        {/* Left: Search Toggle */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="p-2 rounded-lg text-coffee-text hover:text-terracotta transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
          aria-label="Toggle search"
        >
          {searchOpen ? <X size={22} /> : <Search size={22} />}
        </button>

        {/* Center: Logo */}
        <div className="flex items-center justify-center">
          <Logo size="sm" />
        </div>

        {/* Right: Top Right Logout/Login Action */}
        <div className="flex items-center gap-1">
          {isMounted && isUserArea ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-terracotta/10 text-terracotta font-bold text-xs hover:bg-terracotta hover:text-white transition-all shadow-2xs"
              title="Keluar (Logout)"
              aria-label="Logout"
            >
              <LogOut size={16} />
              <span className="text-[11px]">Keluar</span>
            </button>
          ) : (
            <button
              onClick={() => router.push('/auth/login')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-cream-surface text-coffee-dark font-bold text-xs border border-border-subtle hover:border-terracotta transition-all shadow-2xs"
              title="Masuk Akun"
              aria-label="Login"
            >
              <UserIcon size={16} />
              <span className="text-[11px]">Masuk</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Search Bar */}
      {searchOpen && (
        <div className="px-4 pb-3 bg-cream-surface/90 backdrop-blur-sm border-t border-border-subtle">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gold"
            />
            <input
              type="text"
              placeholder={strings.nav.searchPlaceholderMobile}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border-subtle bg-cream-base text-coffee-text placeholder:text-coffee-text/40 focus:outline-none focus:border-terracotta text-sm"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}
