'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Farmer } from '@/types';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { getFarmerTrustTier } from '@/lib/mock/data';
import { cn } from '@/lib/utils';

interface FarmerCardProps {
  farmer: Farmer;
  className?: string;
}

export function FarmerCard({ farmer, className }: FarmerCardProps) {
  const trustTier = getFarmerTrustTier(farmer);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' as const }}
      className={cn(
        'group bg-cream-surface rounded-lg border border-border-subtle overflow-hidden hover:shadow-card transition-shadow',
        className
      )}
    >
      <Link href={`/farmers/${farmer.id}`} className="block">
        <div className="flex flex-col sm:flex-row">
          {/* Portrait */}
          <div className="relative w-full sm:w-40 h-40 sm:h-auto bg-coffee-dark/5 flex-shrink-0 overflow-hidden">
            {farmer.user.avatar && !imgError ? (
              <Image
                src={farmer.user.avatar}
                alt={`${farmer.user.name} — ${farmer.farmName}`}
                fill
                onError={() => setImgError(true)}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 160px"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-coffee-dark/10 to-coffee-dark/5">
                <span className="text-4xl">👨‍🌾</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 p-5">
            {/* Trust Badge */}
            <div className="mb-2">
              <TrustBadge tier={trustTier} size="sm" />
            </div>

            {/* Farmer Name & Farm */}
            <h3 className="font-serif text-lg font-semibold text-coffee-dark mb-0.5 group-hover:text-terracotta transition-colors">
              {farmer.user.name}
            </h3>
            <p className="text-xs font-medium text-terracotta/80 mb-1">
              {farmer.farmName}
            </p>

            {/* Location */}
            <div className="flex items-center gap-1 mb-3">
              <MapPin size={12} className="text-coffee-text/40" />
              <span className="text-xs text-coffee-text/60">{farmer.location}</span>
            </div>

            {/* Bio snippet */}
            {farmer.bio && (
              <p className="text-sm text-coffee-text/70 leading-relaxed line-clamp-2 mb-3 italic">
                &ldquo;{farmer.bio.substring(0, 120)}...&rdquo;
              </p>
            )}

            {/* Stats & CTA */}
            <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Star size={12} className="text-gold fill-gold" />
                  <span className="text-xs font-medium text-coffee-text">{farmer.rating}</span>
                </div>
                {farmer._count && (
                  <span className="text-xs text-coffee-text/50">
                    {farmer._count.products} products
                  </span>
                )}
              </div>
              <span className="text-xs font-medium text-terracotta flex items-center gap-1 group-hover:gap-2 transition-all">
                Meet the Farmer
                <ArrowRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
