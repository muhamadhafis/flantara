'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Farmer } from '@/types';
import { TrustBadge } from '@/components/farmer/TrustBadge';
import { getFarmerTrustTier } from '@/lib/utils/trustTier';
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
        'group bg-cream-surface rounded-3xl border border-border-subtle overflow-hidden hover:shadow-card transition-shadow',
        className
      )}
    >
      <Link href={`/farmers/${farmer.id}`} className="block">
        {/* Portrait */}
        <div className="relative h-56 bg-coffee-dark/5 overflow-hidden">
          {farmer.user.avatar && !imgError ? (
            <Image
              src={farmer.user.avatar}
              alt={`${farmer.user.name} — ${farmer.farmName}`}
              fill
              onError={() => setImgError(true)}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 320px"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-coffee-dark/10 to-coffee-dark/5">
              <span className="text-5xl">👨‍🌾</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-terracotta mb-2">Certified</p>
              <h3 className="font-serif text-xl font-semibold text-coffee-dark leading-tight">{farmer.user.name}</h3>
              <p className="text-sm font-medium text-coffee-text/70 mt-1">{farmer.farmName}</p>
            </div>
            <TrustBadge tier={trustTier} size="sm" />
          </div>

          <div className="flex items-center gap-2 text-xs text-coffee-text/60 mb-4">
            <MapPin size={12} />
            <span>{farmer.location}</span>
          </div>

          {farmer.bio && (
            <p className="text-sm text-coffee-text/70 leading-relaxed line-clamp-3 mb-5 italic">
              &ldquo;{farmer.bio}&rdquo;
            </p>
          )}

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-border-subtle">
            <div className="flex items-center gap-3 text-sm text-coffee-dark">
              <div className="inline-flex items-center gap-1 rounded-full bg-terracotta/10 px-3 py-1">
                <Star size={12} className="text-gold" />
                <span className="font-semibold">{farmer.rating ?? '–'}</span>
              </div>
              <span className="text-xs text-coffee-text/50">
                {farmer._count?.products ?? 0} products
              </span>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-terracotta group-hover:text-cta-primary transition-colors">
              View Farmer
              <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
