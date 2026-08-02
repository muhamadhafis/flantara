import { cn } from '@/lib/utils';

interface MatchScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function MatchScore({ score, size = 'md', className }: MatchScoreProps) {
  const sizeConfig = {
    sm: { outer: 40, inner: 34, stroke: 3, text: 'text-xs', label: 'text-[8px]' },
    md: { outer: 56, inner: 48, stroke: 4, text: 'text-base', label: 'text-[9px]' },
    lg: { outer: 80, inner: 70, stroke: 5, text: 'text-xl', label: 'text-xs' },
  };

  const config = sizeConfig[size];
  const radius = (config.inner - config.stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 90) return 'text-terracotta';
    if (score >= 75) return 'text-gold';
    return 'text-coffee-text/60';
  };

  return (
    <div className={cn('relative inline-flex flex-col items-center', className)}>
      <svg
        width={config.outer}
        height={config.outer}
        viewBox={`0 0 ${config.outer} ${config.outer}`}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={config.outer / 2}
          cy={config.outer / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={config.stroke}
          className="text-coffee-text/10"
        />
        {/* Score arc */}
        <circle
          cx={config.outer / 2}
          cy={config.outer / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={config.stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn('transition-all duration-700 ease-out', getColor())}
        />
      </svg>
      <span
        className={cn(
          'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold',
          config.text,
          getColor()
        )}
      >
        {score}%
      </span>
    </div>
  );
}
