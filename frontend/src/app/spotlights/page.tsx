import Image from 'next/image';
import { mockSpotlights } from '@/lib/mock/data';
import { MapPin, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Curated Spotlights',
  description: 'Discover curated collections of premium Indonesian ingredients from specific origins and seasons.',
};

export default function SpotlightsPage() {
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
          Handpicked collections highlighting the finest ingredients from specific
          regions, seasons, and farming traditions across the Indonesian archipelago.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockSpotlights.map((spotlight) => (
          <Link
            key={spotlight.id}
            href={`/explore?category=${spotlight.category.toLowerCase()}`}
            className="group block bg-cream-surface rounded-xl border border-border-subtle overflow-hidden hover:shadow-card transition-all"
          >
            <div className="relative h-56 md:h-64 overflow-hidden bg-coffee-dark/5">
              {spotlight.heroImage ? (
                <Image
                  src={spotlight.heroImage}
                  alt={spotlight.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-terracotta/20 to-gold/10">
                  <span className="text-5xl">🏝️</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/50 via-coffee-dark/10 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="text-xs font-medium text-cream-base/90 bg-coffee-dark/40 backdrop-blur-sm rounded-full px-3 py-1">
                  {spotlight.category}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h2 className="font-serif text-xl font-semibold text-coffee-dark mb-1 group-hover:text-terracotta transition-colors">
                {spotlight.title}
              </h2>
              <div className="flex items-center gap-1 mb-3">
                <MapPin size={12} className="text-coffee-text/40" />
                <span className="text-xs text-coffee-text/50">{spotlight.origin}</span>
              </div>
              <p className="text-sm text-coffee-text/60 leading-relaxed mb-4">
                {spotlight.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-coffee-text/40">
                  <span className="flex items-center gap-1">
                    <Users size={12} />
                    {spotlight.farmerCount} farmers
                  </span>
                  <span>{spotlight.productCount} products</span>
                </div>
                <span className="text-xs font-medium text-terracotta flex items-center gap-1 group-hover:gap-2 transition-all">
                  Explore
                  <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
