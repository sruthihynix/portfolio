"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/src/content/portfolio";
import { FrameLabel, SectionWrap, SelectionHandles } from "./FigmaPrimitives";

export function MoreWork() {
  const { moreWork } = portfolio;

  return (
    <SectionWrap className="bg-[var(--ink)] text-white">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <FrameLabel label={moreWork.frameLabel} tone="dark" />
          <h2 className="mt-4 font-display text-[clamp(3rem,8vw,5.2rem)] font-black uppercase leading-[0.9] text-white">
            {moreWork.heading}
          </h2>
        </div>
        <p className="max-w-[36ch] text-sm font-medium text-white/70 sm:text-base">
          {moreWork.subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreWork.items.map((item, idx) => (
          <motion.a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.38,
              delay: Math.min(idx * 0.05, 0.25),
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label={`${item.title} — ${item.subtitle} in ${item.tools} (opens in a new tab)`}
            className="group relative flex flex-col justify-between border border-white/20 bg-white/[0.03] p-6 transition-colors duration-200 hover:border-[var(--tape)] hover:bg-white/[0.06]"
          >
            <SelectionHandles accent="tape" />

            <div className="flex items-start justify-between gap-4">
              <span className="font-display text-4xl font-black leading-none text-[var(--tape)]">
                {item.index}
              </span>
              <ArrowUpRight
                className="h-5 w-5 text-white/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tape)]"
                aria-hidden="true"
              />
            </div>

            <div className="mt-8">
              <h3 className="font-display text-3xl font-black uppercase leading-none text-white sm:text-[34px]">
                {item.title}
              </h3>
              <p className="mt-2 flex items-center justify-between text-xs font-bold uppercase tracking-[0.08em] text-white/65">
                <span>{item.subtitle}</span>
                <span className="font-mono text-[var(--tape)]">{item.tools}</span>
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </SectionWrap>
  );
}
