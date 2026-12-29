"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { portfolio } from "@/src/content/portfolio";
import { FrameLabel, SelectionHandles } from "./FigmaPrimitives";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

export function Hero() {
  const { hero } = portfolio;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const portraitRotate = useTransform(scrollYProgress, [0, 1], [2, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative w-full overflow-x-clip bg-[var(--cobalt)] text-white"
    >
      {/* Faint 12-column Figma layout grid */}
      <div
        aria-hidden="true"
        className="hero-grid-overlay pointer-events-none absolute inset-0 mx-auto max-w-[1140px]"
      />

      <div className="relative mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-12 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[1.4fr_0.95fr] md:gap-10 md:pt-16 md:pb-24 lg:gap-14">
        {/* Left copy column with staggered entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="min-w-0"
        >
          <motion.div variants={itemVariants}>
            <FrameLabel label={hero.frameLabel} tone="cobalt" className="mb-6" />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-[clamp(4.2rem,14vw,9.5rem)] font-black uppercase leading-[0.86] tracking-[-0.01em] text-white"
          >
            {hero.name}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 inline-block border-l-4 border-[var(--tape)] pl-3 text-sm font-bold tracking-[0.04em] text-[var(--tape)] sm:text-base"
          >
            {hero.title}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-[26ch] text-[clamp(1.35rem,3vw,1.95rem)] font-bold leading-[1.2] text-white"
          >
            {hero.headline}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-[52ch] text-base leading-relaxed text-white/85 sm:text-[17px]"
          >
            {hero.subline}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <motion.a
              href={hero.primaryCta.href}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="inline-flex items-center gap-2 bg-[var(--tape)] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.04em] text-[var(--ink)] sm:text-base"
            >
              {hero.primaryCta.label}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              href={hero.secondaryCta.href}
              download
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="inline-flex items-center gap-2 border-2 border-white/80 px-6 py-3 text-sm font-bold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:border-[var(--tape)] hover:text-[var(--tape)] sm:text-base"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {hero.secondaryCta.label}
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right framed portrait column with subtle scroll parallax */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT }}
          style={{ y: portraitY, rotate: portraitRotate }}
          className="mx-auto w-full max-w-[330px] md:mx-0 md:ml-auto md:max-w-[360px]"
        >
          <div className="group relative bg-white p-2.5 pb-11 shadow-none transition-transform duration-300 hover:scale-[1.015]">
            <SelectionHandles accent="tape" />

            {/* Subtle top-left Figma dimension tag */}
            <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--cobalt)]">
              <span>{hero.portrait.caption}</span>
              <span className="font-mono text-[var(--muted)]">
                {hero.portrait.dimensions}
              </span>
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0c0d24]">
              <Image
                src={hero.portrait.src}
                alt={hero.portrait.alt}
                fill
                priority
                sizes="(max-width: 768px) 330px, 360px"
                className="object-cover object-top brightness-125 contrast-110 transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>

            <div className="absolute right-2.5 bottom-3 left-2.5 flex items-center justify-between text-xs font-bold text-[var(--ink)]">
              <span>Sruthi Suresh</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Kochi, IN
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
