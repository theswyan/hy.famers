import { Reveal } from "./Reveal";
import { Marked } from "./illustrations/Underline";
import { BalconyArt, KitchenArt, NaturalArt } from "./illustrations/CategoryArt";

const plans = [
  { title: "Balcony Gardening", Art: BalconyArt, label: "Free Guides", sub: "Small Space Starter", desc: "Beginner-friendly plants for small spaces.", perks: ["Container & pot selection", "Sun-mapping your balcony", "10 easy starter plants"], cta: "Read Free Guides" },
  { title: "Kitchen Gardening", Art: KitchenArt, label: "Starter Kit", sub: "Grow-Your-Own Essentials", desc: "Grow your own vegetables and herbs.", perks: ["Seasonal sowing calendar", "Seeds, soil mix & tools", "Harvest & re-sowing plan"], cta: "Get the Starter Kit", featured: true },
  { title: "Natural Gardening", Art: NaturalArt, label: "Explore Courses", sub: "Soil-First Growing", desc: "Learn composting, soil preparation and natural growing.", perks: ["Home composting methods", "Soil preparation & mulching", "Organic pest control"], cta: "Explore Courses" },
];

export default function GardeningJourney() {
  return (
    <section id="store" className="bg-white py-20 sm:py-28">
      <div id="journey" className="container-x">
        <Reveal className="text-center">
          <h2 className="mx-auto max-w-2xl text-[32px] font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
            Discover Your <Marked>Perfect Gardening</Marked> Journey
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-navy/60">From a single pot on the windowsill to a full kitchen garden — pick the path that fits your space.</p>
        </Reveal>
        <div className="mt-14 grid items-center gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className={`flex flex-col items-center rounded-3xl p-7 text-center ${p.featured ? "bg-navy text-white shadow-2xl shadow-navy/40 md:-my-8 md:py-12" : "bg-[#EAF7FB] text-navy"}`}>
                <h3 className="text-2xl font-extrabold leading-tight">{p.title}</h3>
                <div className="mt-5"><p.Art dark={p.featured} /></div>
                <p className={`mt-4 inline-block rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider ${p.featured ? "bg-orange-brand text-white" : "bg-white text-forest"}`}>{p.label}</p>
                <p className="mt-4 font-bold">{p.sub}</p>
                <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-navy/60"}`}>{p.desc}</p>
                <ul className={`mt-5 w-full space-y-2.5 border-t pt-5 text-left text-sm ${p.featured ? "border-white/15" : "border-navy/10"}`}>
                  {p.perks.map((x) => (
                    <li key={x} className="flex items-center gap-2.5">
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] ${p.featured ? "bg-white text-navy" : "bg-navy text-white"}`}>✓</span>{x}
                    </li>
                  ))}
                </ul>
                <a href="#" className={`mt-7 w-full rounded-xl py-3 text-sm font-bold transition ${p.featured ? "bg-white text-navy hover:bg-lime" : "border border-navy/80 hover:bg-navy hover:text-white"}`}>{p.cta}</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
