import { cn } from "@/lib/utils";

/**
 * Heliora Energy logo: a sun/horizon arc with a bolt cut through it,
 * above a panel-grid horizon line. Works on light and dark backgrounds —
 * the wordmark inherits `currentColor`.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-10", className)} aria-hidden="true" role="img">
      <defs>
        <linearGradient id="heliora-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB020" />
          <stop offset="100%" stopColor="#FF7A1A" />
        </linearGradient>
      </defs>
      {/* Sun arc */}
      <path d="M8 34a16 16 0 0 1 32 0Z" fill="url(#heliora-sun)" />
      {/* Bolt */}
      <path d="M26.5 12 18 27h6l-2.5 9L31 21h-6.2Z" fill="#0B1F3A" />
      {/* Panel-grid horizon */}
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.9">
        <path d="M5 39h38" />
        <path d="M12 39v4M24 39v4M36 39v4" />
      </g>
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {!compact && (
        <span className="font-heading text-xl font-bold leading-none tracking-tight">
          Heliora
          <span className="text-signature-gradient"> Energy</span>
        </span>
      )}
    </span>
  );
}
