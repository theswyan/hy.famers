import { Reveal } from "./Reveal";
import { Marked } from "./illustrations/Underline";
import { Gardener } from "./illustrations/Gardener";
import { LeafCluster, Shrub, GrassTuft, FlowerStalk } from "./illustrations/Plants";

const points = [
  { n: "01", t: "Beginner Friendly Learning", d: "Simple, visual lessons that take you from your first seed to your first harvest — no prior experience needed." },
  { n: "02", t: "Practical Gardening Knowledge", d: "Tested advice for Indian seasons, soils and spaces: what to sow, when to water and how to fix common problems." },
  { n: "03", t: "Natural Growing Solutions", d: "Composting, organic pest control and soil care that keep your food chemical-free and your garden thriving." },
];

export default function WhyHYFarmers() {
  return (
    <section id="about-us" className="relative overflow-hidden bg-teal-deep text-white">
      <div className="container-x relative grid items-center gap-12 pb-10 pt-10 lg:grid-cols-[1fr_1.15fr] lg:pt-20">
        <Reveal>
          <h2 className="text-[34px] font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
            Why <br className="hidden sm:block" /><Marked>HY Farmers?</Marked>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            At HY Farmers, we believe everyone can grow their own food. Our hands-on approach turns any balcony, terrace or backyard into a productive garden — with guidance at every step.
          </p>
          <a href="#journey" className="mt-7 inline-block rounded-full bg-orange-brand px-5 py-2.5 text-sm font-bold">Start Growing</a>
        </Reveal>
        <div className="space-y-5">
          {points.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.12}>
              <div className="flex items-stretch">
                {/* notched number tab, like a ticket stub */}
                <div className="relative grid w-20 shrink-0 place-items-center rounded-l-xl bg-white text-3xl font-extrabold text-navy sm:w-24">
                  {p.n}
                  <span className="absolute -right-2 top-3 h-4 w-4 rounded-full bg-teal-deep" />
                  <span className="absolute -right-2 bottom-3 h-4 w-4 rounded-full bg-teal-deep" />
                </div>
                <div className="flex-1 rounded-r-xl border-l-2 border-dashed border-white/60 bg-leaf px-5 py-4">
                  <h3 className="text-lg font-extrabold">{p.t}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/90">{p.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      {/* garden scene where the gardener relaxes; blends teal into lime meadow */}
      <div className="relative h-[300px] sm:h-[380px]">
        <svg viewBox="0 0 1440 380" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M0 200 C 300 150, 520 210, 760 190 C 1000 170, 1200 120, 1440 160 L 1440 380 L 0 380Z" fill="#22795A" />
          <path d="M0 250 C 260 210, 560 250, 820 240 C 1080 230, 1260 200, 1440 220 L 1440 380 L 0 380Z" fill="#65B85C" />
          <path d="M0 300 C 400 270, 900 290, 1440 280 L 1440 380 L 0 380Z" fill="#8BD16A" />
        </svg>
        <LeafCluster className="absolute -left-10 bottom-10 w-[28vw] max-w-[320px]" />
        <Shrub flip className="absolute bottom-24 right-[4%] w-40 sm:w-56" />
        <FlowerStalk className="absolute bottom-20 right-[22%] hidden w-10 sm:block" />
        <Gardener className="absolute bottom-6 left-1/2 w-[92vw] max-w-[560px] -translate-x-1/2 sm:left-[38%]" />
        <GrassTuft className="absolute -bottom-2 right-[12%] w-32" />
        <GrassTuft flip className="absolute -bottom-2 left-[10%] w-28" />
      </div>
    </section>
  );
}
