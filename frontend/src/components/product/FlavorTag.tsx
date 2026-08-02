import { cn } from '@/lib/utils';

interface FlavorTagProps {
  label: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function FlavorTag({ label, className, size = 'sm' }: FlavorTagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-terracotta/20 bg-terracotta/5 text-terracotta font-medium',
        size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1',
        className
      )}
    >
      {label}
    </span>
  );
}
