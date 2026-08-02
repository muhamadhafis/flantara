import { ProductStatus } from '@/types';
import { cn } from '@/lib/utils';
import { Clock, Check, XCircle, Flame } from 'lucide-react';

interface AvailabilityBadgeProps {
  status: ProductStatus;
  harvestDate?: string;
  isLimited?: boolean;
  className?: string;
}

const statusConfig = {
  [ProductStatus.AVAILABLE]: {
    label: 'Available Now',
    icon: Check,
    colors: 'bg-green-50 text-green-700 border-green-200',
  },
  [ProductStatus.PRE_ORDER]: {
    label: 'Pre-Order',
    icon: Clock,
    colors: 'bg-gold/10 text-gold border-gold/20',
  },
  [ProductStatus.SOLD_OUT]: {
    label: 'Sold Out',
    icon: XCircle,
    colors: 'bg-red-50 text-red-600 border-red-200',
  },
};

export function AvailabilityBadge({ status, harvestDate, isLimited, className }: AvailabilityBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span
        className={cn(
          'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border',
          config.colors
        )}
      >
        <Icon size={12} />
        {config.label}
      </span>
      {isLimited && (
        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border bg-terracotta/10 text-terracotta border-terracotta/20">
          <Flame size={12} />
          Limited Harvest
        </span>
      )}
      {status === ProductStatus.PRE_ORDER && harvestDate && (
        <span className="text-[10px] text-coffee-text/50">
          Est. {new Date(harvestDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
        </span>
      )}
    </div>
  );
}
