import { ArrowRight, Users } from 'lucide-react';
import Link from 'next/link';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { FarmerCard } from '@/components/farmer/FarmerCard';
import { productsApi } from '@/lib/api';
import type { Farmer } from '@/types';

export const metadata = {
  title: 'Trending Farmers',
  description: 'Discover the farmers who are currently leading Flantara’s marketplace with verified quality and listings.',
};

export default async function TrendingFarmersPage() {
  const response = await productsApi.getTrendingFarmers(12);
  const farmers: Farmer[] = response.success && response.data ? response.data : [];

  return (
    <div className="editorial-container py-8 md:py-12">
      <section className="mb-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-2">Marketplace Highlights</p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-3">Trending Farmers</h1>
            <p className="text-base text-coffee-text/60 max-w-2xl">Meet certified farmers whose products are gaining traction among global chefs and boutique buyers.</p>
          </div>
          <Link
            href="/farmers"
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-cream-surface px-4 py-3 text-sm font-semibold text-coffee-dark hover:border-terracotta hover:text-terracotta transition-colors"
          >
            View All Farmers
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {farmers.length > 0 ? (
          farmers.map((farmer) => (
            <div key={farmer.id}>
              <FarmerCard farmer={farmer} />
            </div>
          ))
        ) : (
          <div className="col-span-full rounded-3xl border border-border-subtle bg-cream-surface p-12 text-center">
            <Users size={42} className="mx-auto mb-4 text-terracotta" />
            <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-2">No trending farmers found</h2>
            <p className="text-sm text-coffee-text/60">Flantara is still gathering the top farmer komoditas data. Refresh later to see updated market leaders.</p>
          </div>
        )}
      </div>

      <BotanicalDivider />
    </div>
  );
}
