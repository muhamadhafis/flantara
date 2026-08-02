'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { useLocale } from '@/components/LocaleProvider';

export function MobileHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { strings } = useLocale();

  return (
    <header className="md:hidden sticky top-0 z-50 bg-cream-base/95 backdrop-blur-sm border-b border-border-subtle">
      <div className="flex items-center justify-between px-4 h-14">
        {/* Search Button */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="p-2 -ml-2 rounded-lg text-coffee-text hover:text-terracotta transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Toggle search"
        >
          {searchOpen ? <X size={22} /> : <Search size={22} />}
        </button>

        {/* Centered Logo */}
        <Logo size="sm" />

        {/* Placeholder for balance */}
        <div className="w-[44px]" />
      </div>

      {/* Mobile Search Bar */}
      {searchOpen && (
        <div className="px-4 pb-3 bg-cream-surface/80 backdrop-blur-sm border-t border-border-subtle">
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
