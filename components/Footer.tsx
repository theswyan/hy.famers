import { Logo } from "./Logo";

const cols = [
  { h: "Learn", l: ["Growing Guides", "Seasonal Calendar", "Composting", "Courses"] },
  { h: "Store", l: ["Starter Kits", "Seeds", "Tools", "Soil & Compost"] },
];

export default function Footer() {
  return (
    <footer className="bg-navy pb-8 text-white">
      <div className="container-x grid gap-10 pt-4 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            HY Farmers helps families grow their own food — practical gardening guides, natural growing methods and starter kits for every space.
          </p>
          <p className="mt-2 font-hindi text-sm text-white/50">अपना खाना खुद उगाएँ।</p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <h4 className="font-bold underline decoration-orange-brand decoration-2 underline-offset-8">{c.h}</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              {c.l.map((x) => <li key={x}><a href="#" className="hover:text-white">{x}</a></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="font-bold underline decoration-orange-brand decoration-2 underline-offset-8">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li><a href="mailto:hello@hyfarmers.com" className="hover:text-white">hello@hyfarmers.com</a></li>
            <li><a href="#" className="flex items-center gap-2 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>Instagram</a></li>
            <li><a href="#" className="flex items-center gap-2 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M21.5 3.5 2.8 10.7c-1 .4-1 1.6.1 1.9l4.7 1.5 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.9 3.6c.7.5 1.7.1 1.9-.7l3.2-15.4c.2-1-.8-1.9-1.8-1.6zM9.5 14l8.6-7.6-6.9 8.8-.3 3z" /></svg>Telegram</a></li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} HY Farmers. All rights reserved.
      </div>
    </footer>
  );
}
