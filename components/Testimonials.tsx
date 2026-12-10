"use client";
import { useState } from "react";
import { Reveal } from "./Reveal";
import { Marked } from "./illustrations/Underline";
import { LeafCluster, FlowerStalk } from "./illustrations/Plants";

/**
 * DESIGN PLACEHOLDERS — not real reviews.
 * Replace `stories` with real, consented customer submissions before launch.
 */
const stories = [
  { name: "Your story here", place: "City, State", quote: "This space is reserved for a real HY Farmers gardener's story. Share your first harvest with us and it could appear here." },
  { name: "Your story here", place: "City, State", quote: "Placeholder testimonial card. Once real customer submissions arrive, their words, photo and date will replace this text." },
  { name: "Your story here", place: "City, State", quote: "We only publish genuine experiences from our community. Send us a photo of your balcony or kitchen garden to be featured." },
];

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const pages = stories.length;
  return (
    <section className="bg-white pb-24 pt-8">
      <div className="container-x">
        <Reveal className="text-center">
          <h2 className="text-[32px] font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
            <Marked>Stories of</Marked> HY Farmers
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm text-navy/60">Real growers, real harvests. Community stories will appear here as they are submitted.</p>
        </Reveal>
        <div className="mt-12 overflow-hidden">
          <div className="flex transition-transform duration-500 [--card:100%] md:[--card:50%]" style={{ transform: `translateX(calc(-${page} * var(--card)))` }}>
            {stories.map((s, i) => (
              <div key={i} className="w-full shrink-0 px-0 md:w-1/2 md:px-3">
                <article className="relative h-full overflow-hidden rounded-3xl bg-[#EAF7FB] p-7 md:min-h-[260px]">
                  <span className="absolute right-4 top-4 rounded-full bg-orange-brand/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-brand">Design placeholder</span>
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-dashed border-navy/25 bg-white text-navy/30">
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6z" /></svg>
                    </span>
                    <div><p className="font-bold">{s.name}</p><p className="text-xs text-navy/50">{s.place}</p></div>
                  </div>
                  <p className="relative z-10 mt-5 max-w-[78%] text-base font-semibold leading-relaxed text-navy/80">“{s.quote}”</p>
                  <p className="mt-4 text-xs text-navy/40">— Date of submission</p>
                  <LeafCluster className="absolute -bottom-6 -right-6 w-36 opacity-90" />
                  <FlowerStalk className="absolute bottom-0 right-24 w-6" />
                </article>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <button key={i} aria-label={`Show stories ${i + 1}`} onClick={() => setPage(i)} className={`h-2.5 rounded-full transition-all ${i === pages - 1 ? "md:hidden " : ""}${page === i ? "w-6 bg-navy" : "w-2.5 bg-navy/20"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
