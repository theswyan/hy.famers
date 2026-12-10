export function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-2 font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
        <circle cx="16" cy="16" r="16" fill="#F07C3A" />
        <path d="M16 25 C 16 18, 16 14, 16 10" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M16 17 C 10 17, 8 12, 9 8 C 14 9, 16 12, 16 17Z" fill="#fff" />
        <path d="M16 14 C 22 14, 24 10, 23 6 C 18 7, 16 10, 16 14Z" fill="#FFE1CC" />
      </svg>
      <span className="text-lg">HY Farmers</span>
    </a>
  );
}
