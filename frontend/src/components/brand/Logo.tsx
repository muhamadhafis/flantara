import Link from 'next/link';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 group ${className}`}
      aria-label="Flantara — Home"
    >
      {/* Botanical leaf accent */}
      <svg
        width={size === 'lg' ? 28 : size === 'md' ? 24 : 20}
        height={size === 'lg' ? 28 : size === 'md' ? 24 : 20}
        viewBox="0 0 24 24"
        fill="none"
        className="text-terracotta transition-transform duration-300 group-hover:rotate-12"
        aria-hidden="true"
      >
        <path
          d="M12 2C6.5 2 2 6.5 2 12c0 2.5 1 4.8 2.5 6.5C6 16 8.5 14 12 14s6 2 7.5 4.5C21 16.8 22 14.5 22 12c0-5.5-4.5-10-10-10z"
          fill="currentColor"
          opacity="0.15"
        />
        <path
          d="M12 3c-1 4-1 8 2 12M8 6c2 2 6 3 10 2M4 11c3 0 6-1 8-3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span
        className={`font-serif font-bold tracking-wide text-coffee-dark ${sizeClasses[size]}`}
      >
        FLANTARA
      </span>
    </Link>
  );
}
