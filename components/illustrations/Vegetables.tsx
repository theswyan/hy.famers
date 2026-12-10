/* Vegetable card artworks — each a small scene (sky, soil bed, plant) in the shared flat style. */
function Scene({ children, sky = "#9FE0F2" }: { children: React.ReactNode; sky?: string }) {
  return (
    <svg viewBox="0 0 240 170" className="h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <rect width="240" height="170" fill={sky} />
      <ellipse cx="50" cy="30" rx="26" ry="8" fill="#fff" opacity=".8" />
      <ellipse cx="190" cy="22" rx="20" ry="6" fill="#fff" opacity=".7" />
      <path d="M0 100 C 50 70, 90 90, 130 76 C 170 62, 210 80, 240 74 L 240 170 L 0 170Z" fill="#3FA27E" />
      <path d="M0 128 C 70 112, 170 112, 240 124 L 240 170 L 0 170Z" fill="#6B4A35" />
      <path d="M0 140 C 70 126, 170 126, 240 136" stroke="#8A6247" strokeWidth="4" fill="none" />
      {children}
    </svg>
  );
}

export function TomatoArt() {
  return (
    <Scene>
      <path d="M120 140 L 120 40" stroke="#8A6247" strokeWidth="4" />
      <path d="M120 150 C 118 110, 122 80, 120 46" stroke="#22795A" strokeWidth="4" fill="none" />
      {[[100, 60, -1], [140, 74, 1], [98, 96, -1], [142, 110, 1]].map(([x, y, d], i) => (
        <path key={i} d={`M120 ${y + 6} C ${120 + d * 10} ${y - 8}, ${x + d * 14} ${y - 6}, ${x - d * 4} ${y + 4} C ${x + d * 8} ${y + 10}, ${120 + d * 6} ${y + 12}, 120 ${y + 6}Z`} fill={i % 2 ? "#65B85C" : "#2E9363"} />
      ))}
      {[[104, 82, 13], [134, 92, 15], [116, 112, 12], [146, 124, 10], [96, 120, 9]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={i === 4 ? "#F9A03F" : "#E94B3C"} />
          <circle cx={x - r / 3} cy={y - r / 3} r={r / 4} fill="#fff" opacity=".45" />
          <path d={`M${x - 5} ${y - r + 1} L ${x} ${y - r - 4} L ${x + 5} ${y - r + 1}`} stroke="#22795A" strokeWidth="2.5" fill="none" />
        </g>
      ))}
    </Scene>
  );
}

export function BrinjalArt() {
  return (
    <Scene sky="#B9E9F5">
      {[70, 170].map((cx, k) => (
        <g key={cx}>
          <path d={`M${cx} 150 C ${cx - 2} 110, ${cx + 2} 80, ${cx} 54`} stroke="#22795A" strokeWidth="4" fill="none" />
          <path d={`M${cx} 80 C ${cx - 30} 60, ${cx - 46} 70, ${cx - 50} 84 C ${cx - 30} 92, ${cx - 12} 88, ${cx} 80Z`} fill="#2E9363" />
          <path d={`M${cx} 66 C ${cx + 30} 46, ${cx + 46} 56, ${cx + 50} 70 C ${cx + 30} 78, ${cx + 12} 74, ${cx} 66Z`} fill="#65B85C" />
          <path d={`M${cx + 4} 96 C ${cx + 26} 96, ${cx + 30} 128, ${cx + 14} 138 C ${cx} 144, ${cx - 6} 120, ${cx + 4} 96Z`} fill="#5B2A86" />
          <path d={`M${cx + 10} 104 C ${cx + 16} 110, ${cx + 18} 120, ${cx + 14} 128`} stroke="#9E6BCB" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={`M${cx - 4} 92 L ${cx + 4} 88 L ${cx + 14} 94 L ${cx + 4} 100Z`} fill="#22795A" />
          {k === 0 && <circle cx={cx - 18} cy="102" r="6" fill="#B58BE0" />}
        </g>
      ))}
    </Scene>
  );
}

export function SpinachArt() {
  return (
    <Scene sky="#A8E3F3">
      {[50, 100, 150, 200].map((cx, k) => (
        <g key={cx}>
          {[-40, -15, 10, 35].map((r, i) => (
            <path key={i} d="M0 0 C -14 -20, -12 -46, 0 -58 C 12 -46, 14 -20, 0 0Z" fill={(i + k) % 2 ? "#2E9363" : "#4FA35A"} transform={`translate(${cx} ${136}) rotate(${r})`} />
          ))}
          <path d={`M${cx} 136 L ${cx} 96`} stroke="#8BD16A" strokeWidth="2" />
        </g>
      ))}
      <g transform="translate(196 92)">
        <path d="M0 0 L 20 -6 L 26 10 L 6 16Z" fill="#F07C3A" />
        <rect x="-26" y="2" width="28" height="5" rx="2.5" fill="#8A6247" transform="rotate(-12)" />
      </g>
    </Scene>
  );
}
