/* Reusable foliage pieces shared by every scene so the whole site reads as one illustrated world. */
type P = { className?: string; flip?: boolean };

const fl = (flip?: boolean) => (flip ? { transform: "scale(-1,1)", transformOrigin: "center" } : undefined);

/** Broad tropical leaf cluster (big foreground bush). */
export function LeafCluster({ className, flip }: P) {
  return (
    <svg viewBox="0 0 260 220" className={className} aria-hidden>
      <g style={fl(flip)}>
        <path d="M130 220 C 60 170, 10 120, 20 40 C 70 80, 110 130, 130 220Z" fill="#22795A" />
        <path d="M130 220 C 80 160, 50 120, 20 40" stroke="#14583F" strokeWidth="2" fill="none" />
        <path d="M130 220 C 150 150, 200 90, 250 70 C 240 140, 190 190, 130 220Z" fill="#2E9363" />
        <path d="M130 220 C 170 160, 210 110, 250 70" stroke="#1C6B4A" strokeWidth="2" fill="none" />
        <path d="M128 220 C 100 140, 110 60, 150 0 C 175 80, 160 160, 128 220Z" fill="#65B85C" />
        <path d="M128 220 C 130 140, 140 60, 150 0" stroke="#3E8F44" strokeWidth="2" fill="none" />
        <path d="M120 220 C 80 190, 40 180, 0 190 C 40 150, 95 170, 120 220Z" fill="#8BD16A" />
        <path d="M140 220 C 170 190, 220 180, 260 200 C 220 160, 170 175, 140 220Z" fill="#4FA35A" />
      </g>
    </svg>
  );
}

/** Tall grass tuft with blades. */
export function GrassTuft({ className, flip }: P) {
  return (
    <svg viewBox="0 0 160 140" className={className} aria-hidden>
      <g style={fl(flip)}>
        {[
          ["M80 140 C 70 90, 40 50, 10 30 C 50 60, 72 100, 86 140Z", "#22795A"],
          ["M80 140 C 80 80, 90 40, 120 0 C 100 50, 92 100, 90 140Z", "#65B85C"],
          ["M76 140 C 60 100, 55 70, 60 20 C 70 70, 82 100, 86 140Z", "#8BD16A"],
          ["M84 140 C 100 100, 130 80, 160 70 C 130 95, 105 115, 94 140Z", "#2E9363"],
          ["M78 140 C 60 120, 30 110, 0 115 C 30 100, 62 112, 88 140Z", "#4FA35A"],
        ].map(([d, c], i) => (
          <path key={i} d={d} fill={c} />
        ))}
      </g>
    </svg>
  );
}

/** Flower stalk with pink/orange buds like the reference's heliconia accents. */
export function FlowerStalk({ className, flip, color = "#F07C3A" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 80 200" className={className} aria-hidden>
      <g style={fl(flip)}>
        <path d="M40 200 C 38 140, 44 80, 40 20" stroke="#22795A" strokeWidth="3" fill="none" />
        <path d="M40 130 C 20 120, 10 100, 8 80 C 26 92, 36 108, 40 130Z" fill="#65B85C" />
        <path d="M41 160 C 60 150, 72 130, 74 112 C 56 122, 44 140, 41 160Z" fill="#2E9363" />
        {[20, 42, 64, 86].map((y, i) => (
          <ellipse key={y} cx={i % 2 ? 48 : 32} cy={y} rx="8" ry="13" fill={i % 2 ? color : "#F59BB1"} transform={`rotate(${i % 2 ? 25 : -25} ${i % 2 ? 48 : 32} ${y})`} />
        ))}
        <circle cx="40" cy="12" r="5" fill="#FFD166" />
      </g>
    </svg>
  );
}

/** Curling vine with small leaves (used along section edges). */
export function Vine({ className, flip }: P) {
  return (
    <svg viewBox="0 0 300 160" className={className} aria-hidden fill="none">
      <g style={fl(flip)}>
        <path d="M0 150 C 80 140, 120 80, 190 70 C 250 62, 270 30, 300 10" stroke="#65B85C" strokeWidth="3" />
        {[[60, 138, -30], [110, 108, -50], [160, 78, -20], [215, 66, -60], [262, 38, -40]].map(([x, y, r], i) => (
          <path key={i} d="M0 0 C 8 -14, 24 -16, 30 -6 C 18 2, 8 2, 0 0Z" fill={i % 2 ? "#8BD16A" : "#65B85C"} transform={`translate(${x} ${y}) rotate(${r})`} />
        ))}
      </g>
    </svg>
  );
}

/** Small round shrub with dots of flowers. */
export function Shrub({ className, flip }: P) {
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden>
      <g style={fl(flip)}>
        <ellipse cx="100" cy="90" rx="95" ry="35" fill="#22795A" />
        <circle cx="60" cy="70" r="42" fill="#2E9363" />
        <circle cx="120" cy="58" r="50" fill="#4FA35A" />
        <circle cx="160" cy="80" r="34" fill="#65B85C" />
        {[[70, 50], [110, 30], [145, 55], [95, 70], [165, 72], [50, 80]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill={i % 2 ? "#F07C3A" : "#FFE8A3"} />
        ))}
      </g>
    </svg>
  );
}

/** Stylised tree with layered crown. */
export function Tree({ className, flip }: P) {
  return (
    <svg viewBox="0 0 160 220" className={className} aria-hidden>
      <g style={fl(flip)}>
        <path d="M74 220 L 78 120 L 86 120 L 90 220Z" fill="#5B4636" />
        <path d="M82 150 L 110 120" stroke="#5B4636" strokeWidth="5" />
        <ellipse cx="80" cy="95" rx="70" ry="60" fill="#22795A" />
        <ellipse cx="60" cy="80" rx="45" ry="42" fill="#2E9363" />
        <ellipse cx="105" cy="70" rx="45" ry="45" fill="#4FA35A" />
        <ellipse cx="85" cy="45" rx="35" ry="30" fill="#65B85C" />
      </g>
    </svg>
  );
}

/** Flat umbrella-shaped canopy tree like the reference corners. */
export function CanopyTree({ className, flip }: P) {
  return (
    <svg viewBox="0 0 320 240" className={className} aria-hidden>
      <g style={fl(flip)}>
        <path d="M150 240 C 160 180, 150 130, 120 90" stroke="#3B2E26" strokeWidth="9" fill="none" />
        <path d="M140 150 C 180 120, 220 110, 250 90" stroke="#3B2E26" strokeWidth="6" fill="none" />
        <path d="M10 90 C 40 40, 120 20, 180 40 C 220 20, 300 30, 315 70 C 260 90, 200 80, 160 95 C 110 110, 50 110, 10 90Z" fill="#22795A" />
        <path d="M40 75 C 80 45, 140 40, 180 55 C 150 70, 90 85, 40 75Z" fill="#2E9363" />
        <path d="M190 55 C 230 45, 280 50, 300 68 C 260 75, 220 72, 190 55Z" fill="#4FA35A" />
      </g>
    </svg>
  );
}
