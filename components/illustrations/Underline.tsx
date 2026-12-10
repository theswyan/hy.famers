/** Hand-drawn orange brush underline placed behind a heading word. */
export function Underline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden className={className}>
      <path d="M4 15 C 60 6, 140 4, 296 9" stroke="#F07C3A" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M30 20 C 110 13, 190 12, 262 15" stroke="#F07C3A" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7" />
    </svg>
  );
}

export function Marked({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <Underline className="absolute -bottom-1 left-0 z-0 h-[0.35em] w-full" />
    </span>
  );
}
