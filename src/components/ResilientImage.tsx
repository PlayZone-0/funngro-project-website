import { useState } from 'react';
import { Briefcase, Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  variant?: 'company' | 'teen';
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  variant = 'company',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0F171A] text-white p-8 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-[#047857]/20 border border-[#10B981]/30 flex items-center justify-center mb-4">
          {variant === 'company' ? (
            <Briefcase className="w-6 h-6 text-[#10B981]" aria-hidden="true" />
          ) : (
            <Sparkles className="w-6 h-6 text-[#10B981]" aria-hidden="true" />
          )}
        </div>
        <p className="font-display text-lg font-semibold tracking-tight text-white">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
