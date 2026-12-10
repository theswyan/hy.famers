/** Gardener relaxing on a deck chair beside raised veg beds, a watering can and a dog — mirrors the reference's resting traveller. */
export function Gardener({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 300" className={className} aria-hidden>
      {/* raised bed with veg */}
      <rect x="300" y="200" width="200" height="50" rx="6" fill="#8A6247" />
      <rect x="300" y="200" width="200" height="12" rx="6" fill="#6B4A35" />
      {[320, 350, 380, 410, 440, 470].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 204 C ${x - 14} 180, ${x - 8} 164, ${x} 156 C ${x + 8} 164, ${x + 14} 180, ${x} 204Z`} fill={i % 2 ? "#65B85C" : "#2E9363"} />
          {i % 2 === 0 && <circle cx={x + 6} cy="184" r="6" fill="#E94B3C" />}
          {i === 3 && <path d={`M${x} 200 L ${x - 6} 218 L ${x + 6} 218Z`} fill="#F07C3A" />}
        </g>
      ))}
      {/* deck chair */}
      <path d="M60 270 L 120 170 M 170 270 L 110 190 M 70 230 L 190 230" stroke="#6B4A35" strokeWidth="7" strokeLinecap="round" />
      <path d="M86 228 L 128 166 L 190 226Z" fill="#1F4E8C" />
      <path d="M92 222 L 128 172 L 134 180 L 100 226Z" fill="#fff" opacity=".35" />
      {/* person */}
      <path d="M150 208 C 180 200, 220 204, 250 222 L 246 232 C 214 222, 184 220, 156 226Z" fill="#14283A" />
      <path d="M244 220 L 262 226 L 260 236 L 244 232Z" fill="#E9A779" />
      <path d="M120 200 C 120 176, 140 166, 156 176 L 168 214 C 150 222, 128 220, 120 200Z" fill="#F07C3A" />
      <path d="M150 182 C 170 180, 186 172, 198 160" stroke="#E9A779" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="128" cy="160" r="17" fill="#E9A779" />
      <path d="M100 156 C 110 132, 150 130, 160 152 C 140 148, 120 150, 100 156Z" fill="#F2C94C" />
      <ellipse cx="130" cy="152" rx="40" ry="7" fill="#E4B53A" />
      {/* watering can */}
      <g transform="translate(250 240)">
        <rect x="0" y="0" width="38" height="30" rx="5" fill="#65B85C" />
        <path d="M38 8 L 60 -8" stroke="#65B85C" strokeWidth="6" strokeLinecap="round" />
        <path d="M6 0 C 10 -16, 28 -16, 32 0" stroke="#22795A" strokeWidth="4" fill="none" />
      </g>
      {/* dog */}
      <g transform="translate(200 230)">
        <ellipse cx="30" cy="20" rx="28" ry="14" fill="#2B2B33" />
        <circle cx="58" cy="6" r="12" fill="#2B2B33" />
        <path d="M60 -4 L 66 -16 L 70 -2Z" fill="#2B2B33" />
        <path d="M8 30 L 8 44 M 20 30 L 20 44 M 42 30 L 42 44 M 52 28 L 52 44" stroke="#2B2B33" strokeWidth="6" strokeLinecap="round" />
        <path d="M2 16 C -8 10, -10 0, -6 -6" stroke="#2B2B33" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      {/* basket */}
      <path d="M40 260 L 50 290 L 100 290 L 110 260Z" fill="#C98A4B" />
      <circle cx="62" cy="256" r="9" fill="#E94B3C" />
      <circle cx="82" cy="254" r="9" fill="#5B2A86" />
      <path d="M90 258 C 96 240, 104 236, 112 240" stroke="#65B85C" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
