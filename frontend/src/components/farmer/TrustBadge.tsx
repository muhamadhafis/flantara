import { Shield, ShieldCheck, Award } from 'lucide-react';
import { TrustTier } from '@/types';
import { cn } from '@/lib/utils';

interface TrustBadgeProps {
  tier: TrustTier;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
  variant?: 'default' | 'overlay';
}

const tierConfig = {
  [TrustTier.IN_PROGRESS]: {
    label: 'In Progress',
    icon: Shield,
    defaultColors: 'bg-coffee-text/5 text-coffee-text/70 border-coffee-text/15',
    overlayColors: 'bg-white/95 text-coffee-dark border-coffee-text/20 shadow-sm backdrop-blur-md',
    iconColor: 'text-coffee-text/50',
  },
  [TrustTier.VERIFIED]: {
    label: 'Verified by Platform',
    icon: ShieldCheck,
    defaultColors: 'bg-gold/15 text-coffee-dark border-gold/40',
    overlayColors: 'bg-white/95 text-coffee-dark border-gold/60 shadow-md backdrop-blur-md',
    iconColor: 'text-gold',
  },
  [TrustTier.CERTIFIED]: {
    label: 'Certified',
    icon: Award,
    defaultColors: 'bg-gold/20 text-coffee-dark border-gold/60 font-semibold',
    overlayColors: 'bg-white/95 text-coffee-dark border-gold shadow-md backdrop-blur-md font-semibold',
    iconColor: 'text-gold',
  },
};

export function TrustBadge({
  tier,
  size = 'md',
  showLabel = true,
  className,
  variant = 'default',
}: TrustBadgeProps) {
  const config = tierConfig[tier];
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2',
  };

  const iconSizes = { sm: 12, md: 14, lg: 16 };

  const colorStyles = variant === 'overlay' ? config.overlayColors : config.defaultColors;

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full border transition-colors',
        colorStyles,
        sizeClasses[size],
        className
      )}
      role="status"
      aria-label={`Trust status: ${config.label}`}
    >
      <Icon size={iconSizes[size]} className={config.iconColor} />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}
