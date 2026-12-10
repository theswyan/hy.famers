/* Small circular badges illustrating each gardening journey. */
const Ring = ({ children, bg }: { children: React.ReactNode; bg: string }) => (
  <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden>
    <circle cx="60" cy="60" r="58" fill={bg} />
    {children}
  </svg>
);

export function BalconyArt({ dark }: { dark?: boolean }) {
  return (
    <Ring bg={dark ? "#1E3E55" : "#D9F2FA"}>
      <rect x="22" y="70" width="76" height="6" fill="#14283A" />
      {[28, 44, 60, 76, 92].map((x) => <rect key={x} x={x - 1.5} y="76" width="3" height="22" fill="#14283A" />)}
      <rect x="20" y="96" width="80" height="5" fill="#14283A" />
      {[[36, "#F07C3A"], [60, "#E94B3C"], [84, "#F07C3A"]].map(([x, c]) => (
        <g key={x as number}>
          <path d={`M${(x as number) - 10} 58 L ${(x as number) + 10} 58 L ${(x as number) + 7} 70 L ${(x as number) - 7} 70Z`} fill={c as string} />
          <path d={`M${x} 58 C ${(x as number) - 12} 46, ${(x as number) - 6} 34, ${x} 30 C ${(x as number) + 6} 34, ${(x as number) + 12} 46, ${x} 58Z`} fill="#65B85C" />
        </g>
      ))}
    </Ring>
  );
}

export function KitchenArt({ dark }: { dark?: boolean }) {
  return (
    <Ring bg={dark ? "#1E3E55" : "#E4F4DC"}>
      <path d="M24 70 L 96 70 L 88 96 L 32 96Z" fill="#C98A4B" />
      <path d="M30 70 C 34 40, 50 32, 60 32 C 70 32, 86 40, 90 70" stroke="#8A6247" strokeWidth="5" fill="none" />
      <circle cx="44" cy="64" r="10" fill="#E94B3C" />
      <circle cx="64" cy="62" r="9" fill="#F9A03F" />
      <path d="M74 66 C 78 50, 90 48, 94 56 C 88 60, 82 64, 74 66Z" fill="#65B85C" />
      <path d="M54 70 C 52 54, 44 50, 40 46" stroke="#22795A" strokeWidth="3" fill="none" />
      <path d="M70 70 L 76 48 L 82 70Z" fill="#F07C3A" />
    </Ring>
  );
}

export function NaturalArt({ dark }: { dark?: boolean }) {
  return (
    <Ring bg={dark ? "#1E3E55" : "#FCEBDD"}>
      <path d="M20 96 C 40 84, 80 84, 100 96 L 100 104 L 20 104Z" fill="#6B4A35" />
      {[[36, 92], [56, 90], [78, 93]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="5" ry="2" fill="#8A6247" />)}
      <path d="M60 90 L 60 50" stroke="#22795A" strokeWidth="4" />
      <path d="M60 64 C 40 62, 30 48, 32 36 C 48 38, 58 50, 60 64Z" fill="#65B85C" />
      <path d="M60 54 C 80 52, 90 38, 88 26 C 72 28, 62 40, 60 54Z" fill="#8BD16A" />
      <path d="M86 80 C 90 74, 98 74, 100 80 C 96 84, 90 84, 86 80Z" fill="#E9A3B4" />
      <circle cx="30" cy="30" r="9" fill="#F2C94C" />
    </Ring>
  );
}
