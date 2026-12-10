import { Reveal } from "./Reveal";
import { Marked } from "./illustrations/Underline";
import { TomatoArt, BrinjalArt, SpinachArt } from "./illustrations/Vegetables";
import { LeafCluster, FlowerStalk, GrassTuft, Vine } from "./illustrations/Plants";

const guides = [
  { name: "Tomato", hindi: "टमाटर", Art: TomatoArt, days: "60–80 days", level: "Easy", dots: 1, offset: "lg:mt-0" },
  { name: "Brinjal", hindi: "बैंगन", Art: BrinjalArt, days: "70–90 days", level: "Medium", dots: 2, offset: "lg:mt-32" },
  { name: "Spinach", hindi: "पालक", Art: SpinachArt, days: "30–45 days", level: "Easy", dots: 1, offset: "lg:mt-64" },
];

export default function PopularGuides() {
  return (
    <section id="guides" className="relative overflow-hidden bg-teal-deep pb-24 pt-20 text-white sm:pt-28">
      <LeafCluster flip className="pointer-events-none absolute -right-16 top-0 w-[38vw] max-w-[440px] opacity-90" />
      <FlowerStalk className="pointer-events-none absolute right-[22%] top-10 hidden w-12 lg:block" />
      <Vine flip className="pointer-events-none absolute bottom-10 right-0 w-72 opacity-70" />
      <div className="container-x relative">
        <Reveal className="max-w-xl">
          <h2 className="text-[34px] font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
            Explore Our <Marked>Most Popular</Marked> Growing Guides
          </h2>
          <p className="mt-5 max-w-sm text-sm text-white/70">From balcony pots to backyard beds — step-by-step guides for the vegetables Indian families love to grow.</p>
          <a href="#" className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-brand px-5 py-2.5 text-sm font-bold">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-white/25">↗</span> Browse All Guides
          </a>
        </Reveal>
        <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-16">
          {guides.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.12} className={`${g.offset} ${i === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:w-auto" : ""}`}>
              <article className="overflow-hidden rounded-2xl bg-white text-navy shadow-2xl shadow-black/30 transition duration-300 hover:-translate-y-2">
                <div className="m-2.5 h-44 overflow-hidden rounded-xl"><g.Art /></div>
                <div className="px-5 pb-5 pt-2">
                  <h3 className="text-xl font-extrabold">{g.name} <span className="font-hindi text-sm font-semibold text-navy/50">{g.hindi}</span></h3>
                  <div className="mt-2 flex items-center gap-3 text-xs font-semibold text-navy/70">
                    <span className="flex items-center gap-1">⏱ {g.days}</span>
                    <span className="h-1 w-1 rounded-full bg-navy/30" />
                    <span className="flex items-center gap-1">
                      {[0, 1, 2].map((d) => <span key={d} className={`h-2 w-2 rounded-full ${d < g.dots ? "bg-leaf" : "bg-navy/15"}`} />)}
                      <span className="ml-1">{g.level}</span>
                    </span>
                  </div>
                  <a href="#" className="mt-4 flex items-center justify-between rounded-full border border-navy/15 px-4 py-2 text-sm font-bold transition hover:bg-navy hover:text-white">
                    View growing guide <span className="text-orange-brand">→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
          <GrassTuft className="pointer-events-none absolute -bottom-6 left-[30%] hidden w-36 lg:block" />
          <FlowerStalk color="#F59BB1" className="pointer-events-none absolute -left-6 bottom-0 hidden w-10 lg:block" />
        </div>
      </div>
    </section>
  );
}
