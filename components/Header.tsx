"use client";
import { useState } from "react";
import { Logo } from "./Logo";

const links = ["Home", "Guides", "Store", "About Us"];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <Logo />
        <nav className="hidden items-center gap-10 text-sm font-semibold text-navy/80 md:flex">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="transition hover:text-navy">{l}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="#" className="px-4 py-2 text-sm font-semibold text-navy">Login</a>
          <a href="#" className="rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white">Join Free</a>
        </div>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full bg-white/80 md:hidden">
          <svg viewBox="0 0 24 24" className="h-5 w-5" stroke="#14283A" strokeWidth="2.2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="mx-5 rounded-2xl bg-white p-5 shadow-xl md:hidden">
          {links.map((l) => (
            <a key={l} href="#" onClick={() => setOpen(false)} className="block py-2 font-semibold text-navy">{l}</a>
          ))}
          <div className="mt-3 flex gap-3">
            <a href="#" className="flex-1 rounded-full border border-navy py-2 text-center text-sm font-semibold">Login</a>
            <a href="#" className="flex-1 rounded-full bg-navy py-2 text-center text-sm font-semibold text-white">Join Free</a>
          </div>
        </div>
      )}
    </header>
  );
}
