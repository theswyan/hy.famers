"use client";
import { motion } from "framer-motion";

const Icon = ({ d }: { d: string }) => (
  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream">
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#14283A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
  </span>
);

const fieldCls = "w-full bg-transparent text-sm font-bold text-navy outline-none";

export default function GardenSearch() {
  return (
    <motion.form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="mx-5 grid grid-cols-1 gap-3 rounded-3xl bg-white p-4 shadow-2xl shadow-navy/30 sm:mx-auto sm:max-w-[860px] sm:grid-cols-2 md:flex md:items-center md:gap-0 md:rounded-full md:p-2 md:pl-6"
    >
      <label className="flex flex-1 items-center gap-3 md:border-r md:border-navy/10 md:pr-4">
        <Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3" />
        <span className="flex-1">
          <span className="block text-[11px] font-medium text-navy/50">Search plants</span>
          <input className={fieldCls} placeholder="Tomato, chilli, mint…" />
        </span>
      </label>
      <label className="flex flex-1 items-center gap-3 md:border-r md:border-navy/10 md:px-4">
        <Icon d="M12 22V12M12 12C7 12 5 8 5 4c4 0 7 3 7 8zm0 0c5 0 7-4 7-8-4 0-7 3-7 8" />
        <span className="flex-1">
          <span className="block text-[11px] font-medium text-navy/50">Category</span>
          <select className={fieldCls} defaultValue="Kitchen Garden">
            <option>Kitchen Garden</option><option>Balcony Garden</option><option>Herbs</option><option>Fruits</option>
          </select>
        </span>
      </label>
      <label className="flex flex-1 items-center gap-3 md:px-4">
        <Icon d="M12 3v2M12 19v2M5 12H3M21 12h-2M7 7 5.6 5.6M18.4 18.4 17 17M7 17l-1.4 1.4M18.4 5.6 17 7M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
        <span className="flex-1">
          <span className="block text-[11px] font-medium text-navy/50">Growing season</span>
          <select className={fieldCls} defaultValue="Rabi (Winter)">
            <option>Rabi (Winter)</option><option>Kharif (Monsoon)</option><option>Zaid (Summer)</option><option>All Year</option>
          </select>
        </span>
      </label>
      <button className="flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-deep">
        Search
        <span className="grid h-6 w-6 place-items-center rounded-full bg-orange-brand">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="#fff" strokeWidth="3"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </button>
    </motion.form>
  );
}
