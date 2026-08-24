'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ArrowRight, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '@/types';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { FlavorTag } from '@/components/product/FlavorTag';
import { AvailabilityBadge } from '@/components/product/AvailabilityBadge';
import { getFarmerTrustTier } from '@/lib/utils/trustTier';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
  variant?: 'default' | 'compact' | 'featured';
}

export function ProductCard({ product, className, variant = 'default' }: ProductCardProps) {
  const trustTier = getFarmerTrustTier(product.farmer);
  const price = typeof product.price === 'string' ? parseFloat(product.price) : product.price;
  const slug = product.id; // use id — backend has no slug field
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' as const }}
      className={cn(
        'group bg-cream-surface rounded-lg border border-border-subtle overflow-hidden transition-shadow duration-300 hover:shadow-card',
        variant === 'featured' && 'md:col-span-2',
        className
      )}
    >
      <Link href={`/products/${slug}`} className="block">
        {/* Image */}
        <div className={cn(
          'relative overflow-hidden bg-coffee-dark/5',
          variant === 'compact' ? 'h-40' : 'h-52 md:h-56'
        )}>
          {product.images?.[0] && !imgError ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              onError={() => setImgError(true)}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-coffee-dark/10 to-coffee-dark/5">
              <span className="text-4xl">{product.category?.icon || '🌿'}</span>
            </div>
          )}

          {/* Trust Badge Overlay */}
          <div className="absolute top-3 left-3 z-10">
            <TrustBadge tier={trustTier} size="sm" variant="overlay" />
          </div>

          {/* Pre-order badge */}
          {product.status === 'PRE_ORDER' && (
            <div className="absolute top-3 right-3">
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-gold/90 text-coffee-dark">
                Pre-Order
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Origin */}
          <div className="flex items-center gap-1 mb-1.5">
            <MapPin size={12} className="text-terracotta" />
            <span className="text-[11px] font-medium text-terracotta">
              {product.farmer?.location}
            </span>
          </div>

          {/* Product Name */}
          <h3 className="font-serif text-base font-semibold text-coffee-dark leading-snug mb-2 group-hover:text-terracotta transition-colors line-clamp-2">
            {product.name}
          </h3>

          {/* Description as flavor hint */}
          {variant !== 'compact' && product.description && (
            <p className="text-xs text-coffee-text/55 leading-relaxed line-clamp-2 mb-2">
              {product.description}
            </p>
          )}

          {/* Farmer */}
          <p className="text-xs text-coffee-text/60 mb-2">
            by <span className="font-medium text-coffee-text/80">{product.farmer?.user?.name}</span>
          </p>

          {/* Availability */}
          <AvailabilityBadge
            status={product.status}
            harvestDate={product.harvestDate}
            isLimited={product.stock < 20}
          />

          {/* Lab Test Link */}
          <div className="mt-2.5" onClick={(e) => e.stopPropagation()}>
            <a
              href={product.labTestLink || 'https://drive.google.com/file/d/19THCRmmjw3t0XAXZTczsVe8Wk4LYTk2I/view?usp=sharing'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded hover:bg-emerald-100 transition-colors"
            >
              <FileText size={10} />
              Hasil Uji Lab
            </a>
          </div>

          {/* Price & CTA */}
          <div className="flex items-end justify-between mt-3 pt-3 border-t border-border-subtle">
            <div>
              <p className="text-[10px] text-coffee-text/40 uppercase tracking-wider">From</p>
              <p className="text-lg font-bold text-coffee-dark">
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price)}
                <span className="text-xs font-normal text-coffee-text/50 ml-1">/ {product.unit}</span>
              </p>
            </div>
            <span className="text-xs font-medium text-terracotta flex items-center gap-1 group-hover:gap-2 transition-all">
              View
              <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
