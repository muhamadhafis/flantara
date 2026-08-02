'use client';

import { motion } from 'framer-motion';
import type { SensoryProfile as SensoryProfileType } from '@/types';
import { cn } from '@/lib/utils';

interface SensoryProfileProps {
  profile: SensoryProfileType;
  size?: number;
  className?: string;
}

const dimensions: (keyof SensoryProfileType)[] = [
  'aroma', 'sweetness', 'acidity', 'body',
  'roasted', 'spice', 'fruity', 'floral',
];

const labelMap: Record<keyof SensoryProfileType, string> = {
  aroma: 'Aroma',
  sweetness: 'Sweetness',
  acidity: 'Acidity',
  body: 'Body',
  roasted: 'Roasted',
  spice: 'Spice',
  fruity: 'Fruity',
  floral: 'Floral',
};

export function SensoryProfile({ profile, size = 240, className }: SensoryProfileProps) {
  const center = size / 2;
  const maxRadius = size * 0.38;
  const labelRadius = size * 0.46;
  const levels = [20, 40, 60, 80, 100];
  const angleStep = (2 * Math.PI) / dimensions.length;

  const getPoint = (angle: number, value: number) => {
    const r = (value / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle - Math.PI / 2),
      y: center + r * Math.sin(angle - Math.PI / 2),
    };
  };

  const dataPoints = dimensions.map((dim, i) => {
    const angle = i * angleStep;
    return getPoint(angle, profile[dim]);
  });

  const pathD = dataPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ') + ' Z';

  return (
    <div className={cn('inline-flex flex-col items-center', className)}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Grid circles */}
        {levels.map((level) => {
          const r = (level / 100) * maxRadius;
          return (
            <circle
              key={level}
              cx={center}
              cy={center}
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-coffee-text/10"
            />
          );
        })}

        {/* Axis lines */}
        {dimensions.map((_, i) => {
          const angle = i * angleStep;
          const end = getPoint(angle, 100);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={end.x}
              y2={end.y}
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-coffee-text/10"
            />
          );
        })}

        {/* Data polygon */}
        <motion.path
          d={pathD}
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-terracotta"
          fillOpacity={0.15}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          style={{ transformOrigin: `${center}px ${center}px` }}
        />

        {/* Data points */}
        {dataPoints.map((point, i) => (
          <motion.circle
            key={dimensions[i]}
            cx={point.x}
            cy={point.y}
            r="3"
            fill="currentColor"
            className="text-terracotta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.05 }}
          />
        ))}

        {/* Labels */}
        {dimensions.map((dim, i) => {
          const angle = i * angleStep;
          const pos = {
            x: center + labelRadius * Math.cos(angle - Math.PI / 2),
            y: center + labelRadius * Math.sin(angle - Math.PI / 2),
          };
          return (
            <text
              key={dim}
              x={pos.x}
              y={pos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-coffee-text/60 text-[10px] font-sans"
            >
              {labelMap[dim]}
            </text>
          );
        })}
      </svg>

      {/* Bar representation below */}
      <div className="w-full mt-4 space-y-2">
        {dimensions.map((dim) => (
          <div key={dim} className="flex items-center gap-2">
            <span className="text-xs text-coffee-text/60 w-20 text-right font-medium">
              {labelMap[dim]}
            </span>
            <div className="flex-1 h-2 rounded-full bg-coffee-text/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-terracotta/70"
                initial={{ width: 0 }}
                animate={{ width: `${profile[dim]}%` }}
                transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' as const }}
              />
            </div>
            <span className="text-[10px] text-coffee-text/40 w-8">{profile[dim]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
