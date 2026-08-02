import Image from 'next/image';
import { MapPin, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { categoriesApi } from '@/lib/api';
import type { Category } from '@/types';

const DEFAULT_DESCRIPTION =
  'Telusuri kategori komoditas unggulan dengan gambar produk dan kategori langsung dari inventaris Flantara.';

export const metadata = {
  title: 'Komoditas Flantara',
  description: 'Jelajahi kategori komoditas unggulan yang ditampilkan langsung dari API Flantara.',
};

async function fetchCategories(): Promise<Category[]> {
  const response = await categoriesApi.getAll();
  if (response.success && response.data) {
    return response.data.slice(0, 4);
  }
  return [];
}

export default async function KomoditasPage() {
  const categories = await fetchCategories();
  const loading = false;

  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="mb-10">
        <p className="text-sm font-medium text-terracotta tracking-widest uppercase mb-2">
          Curated Collections
        </p>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-coffee-dark mb-3">
          Curated from the islands.
        </h1>
        <p className="text-base text-coffee-text/60 max-w-2xl">
          Handpicked collections built on live category data from the Flantara marketplace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-72 rounded-xl bg-coffee-dark/5 animate-pulse" />
          ))
        ) : categories.length > 0 ? (
          categories.map((category) => (
            <Link
              key={category.id}
              href={`/explore?category=${category.slug}`}
              className="group block bg-cream-surface rounded-xl border border-border-subtle overflow-hidden hover:shadow-card transition-all"
            >
              <div className="relative h-56 md:h-64 overflow-hidden bg-coffee-dark/5">
                <Image
                  src={category.image ?? '/images/products/coffee-1.jpg'}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/50 via-coffee-dark/10 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="text-xs font-medium text-cream-base/90 bg-coffee-dark/40 backdrop-blur-sm rounded-full px-3 py-1">
                    {category.name}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h2 className="font-serif text-xl font-semibold text-coffee-dark mb-1 group-hover:text-terracotta transition-colors">
                  {category.name}
                </h2>
                <div className="flex items-center gap-1 mb-3">
                  <MapPin size={12} className="text-coffee-text/40" />
                  <span className="text-xs text-coffee-text/50">Komoditas {category.group.replace('_', ' ').toLowerCase()}</span>
                </div>
                <p className="text-sm text-coffee-text/60 leading-relaxed mb-4">
                  {DEFAULT_DESCRIPTION}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-coffee-text/40">
                    <span className="flex items-center gap-1">
                      <Users size={12} />
                      {category.icon ?? '🌿'}
                    </span>
                    <span>{category.slug}</span>
                  </div>
                  <span className="text-xs font-medium text-terracotta flex items-center gap-1 group-hover:gap-2 transition-all">
                    Jelajah
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full rounded-xl bg-cream-surface border border-border-subtle p-12 text-center">
            <p className="text-sm text-coffee-text/60">No komoditas categories are available right now.</p>
          </div>
        )}
      </div>
    </div>
  );
}
