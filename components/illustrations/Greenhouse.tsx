/** Glass greenhouse with a navy-blue roof — the HY Farmers counterpart of the reference's lake cabin. */
export function Greenhouse({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 200" className={className} aria-hidden>
      <defs>
        <linearGradient id="gh-glass" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#E8F8FD" />
          <stop offset="1" stopColor="#9EDCEF" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="192" rx="128" ry="10" fill="#1C6B4A" opacity=".35" />
      {/* side wing */}
      <rect x="150" y="98" width="96" height="90" fill="url(#gh-glass)" stroke="#14283A" strokeWidth="3" />
      <path d="M144 100 L 198 62 L 252 100Z" fill="#2B5FA8" stroke="#14283A" strokeWidth="3" strokeLinejoin="round" />
      {[174, 198, 222].map((x) => (
        <line key={x} x1={x} y1="100" x2={x} y2="188" stroke="#14283A" strokeWidth="2" />
      ))}
      <line x1="150" y1="140" x2="246" y2="140" stroke="#14283A" strokeWidth="2" />
      {/* main house */}
      <path d="M20 188 L 20 92 L 90 30 L 160 92 L 160 188Z" fill="url(#gh-glass)" stroke="#14283A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M8 98 L 90 22 L 172 98 L 160 104 L 90 42 L 20 104Z" fill="#1F4E8C" stroke="#14283A" strokeWidth="3" strokeLinejoin="round" />
      {[55, 90, 125].map((x) => (
        <line key={x} x1={x} y1={x === 90 ? 42 : 72} x2={x} y2="188" stroke="#14283A" strokeWidth="2" />
      ))}
      <line x1="20" y1="132" x2="160" y2="132" stroke="#14283A" strokeWidth="2" />
      {/* glass shine */}
      <path d="M30 120 L 50 100 M 30 160 L 70 120" stroke="#fff" strokeWidth="4" opacity=".7" strokeLinecap="round" />
      {/* door */}
      <rect x="74" y="142" width="32" height="46" fill="#F5F8F4" stroke="#14283A" strokeWidth="2" />
      <circle cx="100" cy="166" r="2" fill="#14283A" />
      {/* plants inside */}
      {[34, 46, 130, 144, 168, 190, 214, 234].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 188 C ${x - 8} 174, ${x - 6} 166, ${x} 160 C ${x + 6} 166, ${x + 8} 174, ${x} 188Z`} fill={i % 2 ? "#65B85C" : "#22795A"} />
          {i % 3 === 0 && <circle cx={x + 3} cy="170" r="3" fill="#E94B3C" />}
        </g>
      ))}
      {/* chimney vent */}
      <rect x="114" y="40" width="12" height="22" fill="#14283A" />
    </svg>
  );
}
