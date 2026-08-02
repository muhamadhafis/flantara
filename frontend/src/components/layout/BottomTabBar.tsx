'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Sparkles, Package, User, Globe2, Plus, ShoppingBag, Bookmark } from 'lucide-react';
import { cn } from '@/lib/utils';

// Public Guest Mobile Tabs
const publicTabs = [
  { href: '/', label: 'Beranda', icon: Home },
  { href: '/explore', label: 'Jelajah', icon: Compass },
  { href: '/matcher', label: 'AI Match', icon: Sparkles, isCenter: true },
  { href: '/farmers', label: 'Petani', icon: Package },
  { href: '/auth/login', label: 'Masuk', icon: User },
];

// Farmer Mobile Tabs
const farmerTabs = [
  { href: '/farmer/dashboard', label: 'Dashboard', icon: Home },
  { href: '/farmer/dashboard#listings', label: 'Listings', icon: Package },
  { href: '/farmer/story', label: 'AI Story', icon: Sparkles, isCenter: true },
  { href: '/farmer/export-readiness', label: 'Ekspor', icon: Globe2 },
  { href: '/farmer/products/new', label: '+ Baru', icon: Plus },
];

// Buyer Mobile Tabs
const buyerTabs = [
  { href: '/buyer/dashboard', label: 'Dashboard', icon: Home },
  { href: '/explore', label: 'Katalog', icon: Compass },
  { href: '/matcher', label: 'AI Match', icon: Sparkles, isCenter: true },
  { href: '/buyer/dashboard#transactions', label: 'Pesanan', icon: ShoppingBag },
  { href: '/buyer/dashboard#saved', label: 'Simpan', icon: Bookmark },
];

export function BottomTabBar() {
  const pathname = usePathname();

  const isFarmer = pathname.startsWith('/farmer/') || pathname === '/farmer';
  const isBuyer = pathname.startsWith('/buyer');

  const activeTabs = isFarmer
    ? farmerTabs
    : isBuyer
    ? buyerTabs
    : publicTabs;

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-border-subtle safe-bottom shadow-lg"
      role="navigation"
      aria-label="Mobile navigation"
    >
      <div className="flex items-end justify-around px-2 pt-1 pb-2">
        {activeTabs.map((tab) => {
          const isActive = tab.href === '/'
            ? pathname === '/'
            : pathname.startsWith(tab.href);
          const Icon = tab.icon;

          if (tab.isCenter) {
            return (
              <Link
                key={tab.href + tab.label}
                href={tab.href}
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
              key={tab.href + tab.label}
              href={tab.href}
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
  );
}
