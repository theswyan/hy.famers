"use client";
import { motion } from "framer-motion";
import { HeroLandscape } from "./illustrations/HeroLandscape";
import { Marked } from "./illustrations/Underline";
import GardenSearch from "./GardenSearch";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[760px] overflow-hidden bg-teal-deep sm:min-h-[880px] lg:min-h-[960px]">
      <HeroLandscape />
      <div className="container-x relative z-10 pt-28 text-center sm:pt-32">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-[34px] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[64px]"
        >
          Grow Your Own Food and Discover the <Marked>Joy of Gardening</Marked>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mx-auto mt-5 max-w-xl text-sm font-medium text-navy/80 sm:text-base"
        >
          Learn practical gardening, grow fresh vegetables and build your own green space.
        </motion.p>
      </div>
      <div className="absolute inset-x-0 bottom-[7%] z-20">
        <GardenSearch />
      </div>
    </section>
  );
}
