import { Greenhouse } from "./Greenhouse";
import { LeafCluster, GrassTuft, FlowerStalk, CanopyTree, Shrub } from "./Plants";

/** Full-bleed hero scene: sky, layered mountains, a lake of crops, central greenhouse island and lush foreground. */
export function HeroLandscape() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hl-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B7EAF7" />
            <stop offset=".55" stopColor="#65D0EE" />
            <stop offset="1" stopColor="#3FB6DD" />
          </linearGradient>
          <linearGradient id="hl-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4CC3E6" />
            <stop offset="1" stopColor="#1E8FBF" />
          </linearGradient>
          <linearGradient id="hl-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#103D50" stopOpacity="0" />
            <stop offset="1" stopColor="#103D50" />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#hl-sky)" />
        {/* clouds */}
        {[[180, 160, 1], [1180, 120, 1.2], [760, 90, .8], [420, 250, .7], [1300, 300, .6]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity=".9">
            <ellipse cx="0" cy="0" rx="70" ry="18" />
            <ellipse cx="-20" cy="-14" rx="34" ry="22" />
            <ellipse cx="22" cy="-18" rx="30" ry="26" />
          </g>
        ))}
        {/* far mountains */}
        <path d="M0 520 L 120 420 L 220 470 L 360 360 L 500 460 L 620 400 L 760 480 L 900 380 L 1040 450 L 1180 370 L 1320 450 L 1440 400 L 1440 600 L 0 600Z" fill="#7CC9C9" opacity=".8" />
        <path d="M0 560 C 120 470, 220 500, 300 460 C 400 410, 480 500, 600 480 C 700 460, 820 520, 940 470 C 1060 420, 1160 500, 1260 470 C 1340 450, 1400 470, 1440 480 L 1440 640 L 0 640Z" fill="#3FA27E" />
        <path d="M0 600 C 140 540, 260 560, 380 530 C 500 500, 560 560, 700 560 L 700 680 L 0 680Z" fill="#22795A" />
        <path d="M760 570 C 900 520, 1040 540, 1160 520 C 1280 500, 1380 540, 1440 530 L 1440 680 L 760 680Z" fill="#22795A" />
        {/* lake */}
        <path d="M0 640 C 300 610, 1100 610, 1440 640 L 1440 900 L 0 900Z" fill="url(#hl-water)" />
        {[[220, 690], [1180, 700], [400, 760], [1020, 780], [700, 820]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="70" height="3" rx="1.5" fill="#fff" opacity=".45" />
        ))}
        {/* crop-field island */}
        <path d="M380 720 C 480 640, 960 640, 1060 720 C 1000 780, 460 790, 380 720Z" fill="#4FA35A" />
        <path d="M420 715 C 520 665, 920 665, 1020 715 C 960 750, 500 755, 420 715Z" fill="#65B85C" />
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <path key={r} d={`M${450 + r * 14} ${720 - r * 8} C ${600} ${690 - r * 8}, ${840} ${690 - r * 8}, ${990 - r * 14} ${720 - r * 8}`} stroke="#8BD16A" strokeWidth="5" fill="none" strokeDasharray="10 8" />
        ))}
        <rect width="1440" height="140" fill="url(#hl-fade)" y="760" />
      </svg>
      {/* greenhouse sits on the island */}
      <Greenhouse className="absolute bottom-[24%] left-1/2 w-[min(42vw,320px)] -translate-x-1/2" />
      {/* framing foreground */}
      <CanopyTree className="absolute -left-10 top-[38%] w-[30vw] max-w-[380px] opacity-95" />
      <CanopyTree flip className="absolute -right-10 top-[42%] w-[26vw] max-w-[340px] opacity-95" />
      <LeafCluster className="absolute -bottom-6 -left-8 w-[34vw] max-w-[420px]" />
      <LeafCluster flip className="absolute -bottom-8 -right-8 w-[30vw] max-w-[380px]" />
      <FlowerStalk className="absolute bottom-[10%] left-[18%] hidden w-14 md:block" />
      <FlowerStalk flip color="#F59BB1" className="absolute bottom-[12%] right-[20%] hidden w-12 md:block" />
      <GrassTuft className="absolute bottom-0 left-[28%] w-40" />
      <GrassTuft flip className="absolute bottom-0 right-[30%] w-32" />
      <Shrub className="absolute bottom-[14%] left-[30%] hidden w-36 lg:block" />
    </div>
  );
}
