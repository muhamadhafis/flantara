interface BotanicalDividerProps {
  className?: string;
  variant?: 'full' | 'short';
}

export function BotanicalDivider({ className = '', variant = 'full' }: BotanicalDividerProps) {
  return (
    <div className={`flex items-center justify-center py-8 ${className}`} aria-hidden="true">
      <svg
        width={variant === 'full' ? 280 : 160}
        height="24"
        viewBox={variant === 'full' ? '0 0 280 24' : '0 0 160 24'}
        fill="none"
        className="text-gold/40"
      >
        {/* Left branch */}
        <path
          d={variant === 'full'
            ? 'M20 12 Q60 4 100 12 Q110 6 120 12'
            : 'M10 12 Q30 4 50 12 Q55 6 60 12'
          }
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        {/* Left leaves */}
        <path
          d={variant === 'full'
            ? 'M45 8 Q50 4 55 8 Q50 12 45 8Z M70 6 Q75 2 80 6 Q75 10 70 6Z M95 8 Q100 4 105 8 Q100 12 95 8Z'
            : 'M25 8 Q30 4 35 8 Q30 12 25 8Z M42 7 Q47 3 52 7 Q47 11 42 7Z'
          }
          fill="currentColor"
          opacity="0.6"
        />
        {/* Center element */}
        <circle
          cx={variant === 'full' ? 140 : 80}
          cy="12"
          r="3"
          fill="currentColor"
          opacity="0.8"
        />
        <circle
          cx={variant === 'full' ? 140 : 80}
          cy="12"
          r="5"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          opacity="0.4"
        />
        {/* Right branch */}
        <path
          d={variant === 'full'
            ? 'M160 12 Q170 6 180 12 Q220 4 260 12'
            : 'M100 12 Q105 6 110 12 Q130 4 150 12'
          }
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        {/* Right leaves */}
        <path
          d={variant === 'full'
            ? 'M175 8 Q180 4 185 8 Q180 12 175 8Z M200 6 Q205 2 210 6 Q205 10 200 6Z M235 8 Q240 4 245 8 Q240 12 235 8Z'
            : 'M108 7 Q113 3 118 7 Q113 11 108 7Z M125 8 Q130 4 135 8 Q130 12 125 8Z'
          }
          fill="currentColor"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}
