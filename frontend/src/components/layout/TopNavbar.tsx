'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Globe, User, Plus, Sparkles, ShieldCheck, ArrowRight, LogOut, Package, ShoppingBag } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/utils';
import { useLocale } from '@/components/LocaleProvider';

export function TopNavbar() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const { locale, toggleLocale, strings } = useLocale();

  const publicNavLinks = [
    { href: '/', label: strings.nav.home },
    { href: '/explore', label: strings.nav.explore },
    { href: '/farmers', label: strings.nav.farmers },
    { href: '/spotlights', label: strings.nav.spotlights },
    { href: '/about', label: strings.nav.about },
  ];

  const farmerNavLinks = [
    { href: '/farmer/dashboard', label: strings.nav.farmerDashboard },
    { href: '/farmer/story', label: strings.nav.farmerStory },
    { href: '/farmer/export-readiness', label: strings.nav.farmerExportReadiness },
  ];

  const buyerNavLinks = [
    { href: '/buyer/dashboard', label: strings.nav.buyerDashboard },
    { href: '/explore', label: strings.nav.buyerExplore },
    { href: '/matcher', label: strings.nav.buyerMatcher },
  ];

  const isFarmer = pathname.startsWith('/farmer/') || pathname === '/farmer';
  const isBuyer = pathname.startsWith('/buyer');

  const activeNavLinks = isFarmer
    ? farmerNavLinks
    : isBuyer
    ? buyerNavLinks
    : publicNavLinks;

  return (
    <header className="hidden md:block sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border-subtle shadow-sm">
      <nav className="editorial-container flex items-center justify-between h-16">
        {/* Logo & Portal Badge */}
        <div className="flex items-center gap-4">
          <Logo size="md" />

          {isFarmer && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/10 border border-terracotta/20 text-terracotta text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={14} />
              Farmer Portal
            </span>
          )}

          {isBuyer && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-coffee-dark text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} className="text-gold" />
              Culinary Buyer
            </span>
          )}
        </div>

        {/* Dynamic Context Navigation Links */}
        <div className="flex items-center gap-7">
          {activeNavLinks.map((link) => {
            const isActive = link.href === '/'
              ? pathname === '/'
              : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href + link.label}
                href={link.href}
                className={cn(
                  'relative py-1 text-sm font-semibold transition-colors duration-200 hover:text-terracotta flex items-center',
                  isActive ? 'text-terracotta font-bold' : 'text-coffee-dark/80'
                )}
              >
                <span>{link.label}</span>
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
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 rounded-xl text-coffee-dark hover:text-terracotta hover:bg-cream-surface transition-colors"
            aria-label="Toggle search"
          >
            <Search size={18} />
          </button>

          {/* Farmer Specific Action Button */}
          {isFarmer && (
            <>
              <Link
                href="/farmer/products/new"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cta-primary text-cream-base text-xs font-bold hover:bg-cta-primary-hover transition-colors shadow-sm"
              >
                <Plus size={14} />
                Listing Baru
              </Link>
              <div className="h-4 w-px bg-border-subtle" />
              <Link
                href="/farmer/dashboard"
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cream-surface border border-border-subtle text-xs font-bold text-coffee-dark hover:border-terracotta transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-terracotta/20 flex items-center justify-center text-[10px] font-bold text-terracotta">
                  BS
                </div>
                <span>Bu Sari</span>
              </Link>
              <Link
                href="/"
                className="p-2 text-coffee-text/40 hover:text-coffee-dark transition-colors"
                title="Keluar ke Beranda"
              >
                <LogOut size={16} />
              </Link>
            </>
          )}

          {/* Buyer Specific Action Button */}
          {isBuyer && (
            <>
              <Link
                href="/matcher"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold text-coffee-dark text-xs font-bold hover:bg-gold/90 transition-colors shadow-sm"
              >
                <Sparkles size={14} />
                AI Matcher
              </Link>
              <div className="h-4 w-px bg-border-subtle" />
              <Link
                href="/buyer/dashboard"
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cream-surface border border-border-subtle text-xs font-bold text-coffee-dark hover:border-terracotta transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-gold/30 flex items-center justify-center text-[10px] font-bold text-coffee-dark">
                  DP
                </div>
                <span>Chef Dian</span>
              </Link>
              <Link
                href="/"
                className="p-2 text-coffee-text/40 hover:text-coffee-dark transition-colors"
                title="Keluar ke Beranda"
              >
                <LogOut size={16} />
              </Link>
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
                className="text-sm font-semibold px-4 py-2 rounded-xl bg-cta-primary text-cream-base hover:bg-cta-primary-hover transition-colors shadow-sm"
              >
                {strings.nav.register}
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-border-subtle bg-white/90 backdrop-blur-md shadow-inner">
          <div className="editorial-container py-3">
            <div className="relative max-w-2xl mx-auto">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-terracotta"
              />
              <input
                type="text"
                placeholder={
                  isFarmer
                    ? strings.nav.searchPlaceholderFarmer
                    : strings.nav.searchPlaceholder
                }
                className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-border-medium bg-cream-surface text-coffee-dark placeholder:text-coffee-text/40 focus:outline-none focus:border-terracotta text-sm font-medium"
                autoFocus
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
