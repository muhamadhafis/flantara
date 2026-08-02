import { ArrowRight, Package } from 'lucide-react';
import Link from 'next/link';
import { ProductCard } from '@/components/product/ProductCard';
import { BotanicalDivider } from '@/components/brand/BotanicalDivider';
import { productsApi } from '@/lib/api';
import type { Product } from '@/types';

export const metadata = {
  title: 'Pre-Order Listings',
  description: 'Browse upcoming harvests available for pre-order from trusted Indonesian farmers.',
};

export default async function PreOrderPage() {
  const response = await productsApi.getPreOrder(1, 20);
  const products: Product[] = response.success && response.data ? response.data : [];

  return (
    <div className="editorial-container py-8 md:py-12">
      <section className="mb-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-2">Future Harvests</p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-3">Pre-Order Listings</h1>
            <p className="text-base text-coffee-text/60 max-w-2xl">Reserve premium ingredients now for upcoming harvests from verified Indonesian farms.</p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-cream-surface px-4 py-3 text-sm font-semibold text-coffee-dark hover:border-terracotta hover:text-terracotta transition-colors"
          >
            Explore All Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length > 0 ? (
          products.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <div className="col-span-full rounded-3xl border border-border-subtle bg-cream-surface p-12 text-center">
            <Package size={42} className="mx-auto mb-4 text-terracotta" />
            <h2 className="font-serif text-2xl font-bold text-coffee-dark mb-2">No pre-order items available</h2>
            <p className="text-sm text-coffee-text/60">Currently there are no upcoming harvests available for reservation. Check again later.</p>
          </div>
        )}
      </div>

      <BotanicalDivider />
    </div>
  );
}
