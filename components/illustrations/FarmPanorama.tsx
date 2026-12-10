import { Greenhouse } from "./Greenhouse";
import { CanopyTree, LeafCluster, Tree, GrassTuft, FlowerStalk } from "./Plants";

/** Wide agricultural panorama that sits above the footer and dissolves into navy. */
export function FarmPanorama() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden sm:h-[520px]" aria-hidden>
      <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="fp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset=".35" stopColor="#B7EAF7" />
            <stop offset="1" stopColor="#65D0EE" />
          </linearGradient>
          <linearGradient id="fp-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#14283A" stopOpacity="0" />
            <stop offset="1" stopColor="#14283A" />
          </linearGradient>
        </defs>
        <rect width="1440" height="520" fill="url(#fp-sky)" />
        {[[260, 120], [980, 90], [1240, 150]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`} fill="#fff">
            <ellipse rx="60" ry="14" /><ellipse cx="-14" cy="-10" rx="28" ry="18" /><ellipse cx="18" cy="-12" rx="26" ry="20" />
          </g>
        ))}
        {/* birds */}
        {[[700, 110], [730, 96], [760, 120]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} q 8 -8 16 0 q 8 -8 16 0`} stroke="#14283A" strokeWidth="2" fill="none" />
        ))}
        <path d="M0 300 L 160 200 L 300 260 L 460 170 L 620 250 L 780 180 L 940 260 L 1100 190 L 1260 250 L 1440 200 L 1440 360 L 0 360Z" fill="#7CC9C9" />
        <path d="M0 330 C 200 260, 360 300, 520 280 C 700 255, 860 310, 1040 280 C 1200 255, 1340 290, 1440 280 L 1440 420 L 0 420Z" fill="#3FA27E" />
        {/* striped fields */}
        <path d="M0 370 C 300 340, 600 350, 820 370 L 820 520 L 0 520Z" fill="#65B85C" />
        <path d="M640 380 C 900 340, 1200 350, 1440 360 L 1440 520 L 640 520Z" fill="#8BD16A" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M${-40 + i * 100} 520 L ${200 + i * 60} 372`} stroke="#4FA35A" strokeWidth="6" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M${700 + i * 110} 520 C ${820 + i * 80} 440, ${900 + i * 70} 400, ${960 + i * 60} 364`} stroke="#65B85C" strokeWidth="6" fill="none" />
        ))}
        {/* veg rows */}
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={260 + i * 26} cy={420 + (i % 2) * 6} r="7" fill={i % 3 ? "#22795A" : "#E94B3C"} />
        ))}
        {/* fence */}
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={i} x={40 + i * 22} y="384" width="4" height="22" fill="#F5F8F4" />
        ))}
        <rect x="40" y="390" width="380" height="3" fill="#F5F8F4" />
        <rect width="1440" height="140" y="380" fill="url(#fp-fade)" />
      </svg>
      <Greenhouse className="absolute bottom-[18%] right-[12%] w-[38vw] max-w-[300px] sm:right-[18%]" />
      <Tree className="absolute bottom-[26%] left-[44%] hidden w-24 sm:block" />
      <Tree className="absolute bottom-[28%] left-[50%] hidden w-16 sm:block" />
      <CanopyTree className="absolute -left-10 top-6 w-[40vw] max-w-[420px]" />
      <LeafCluster className="absolute -bottom-6 left-[-30px] w-[30vw] max-w-[320px]" />
      <LeafCluster flip className="absolute -bottom-10 right-[-30px] w-[24vw] max-w-[260px]" />
      <FlowerStalk className="absolute bottom-[8%] left-[22%] hidden w-10 sm:block" />
      <GrassTuft className="absolute bottom-0 left-[34%] w-28" />
    </div>
  );
}
