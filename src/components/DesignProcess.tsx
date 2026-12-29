"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { portfolio } from "@/src/content/portfolio";
import { FrameLabel, SectionWrap } from "./FigmaPrimitives";

export function DesignProcess() {
  const { process } = portfolio;

  return (
    <SectionWrap id="process" className="bg-[var(--tape)] text-[var(--ink)]">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <FrameLabel
            label={process.frameLabel}
            tone="light"
            className="!border-[var(--ink)]/35 !text-[var(--ink)]"
          />
          <h2 className="mt-4 font-display text-[clamp(3rem,8vw,5.2rem)] font-black uppercase leading-[0.9] text-[var(--ink)]">
            {process.heading}
          </h2>
        </div>
        <p className="max-w-[38ch] text-sm font-bold text-[var(--ink)]/80 sm:text-base">
          {process.subheading}
        </p>
      </div>

      {/* Vertical on mobile, horizontal 6-column flow on desktop */}
      <ol className="grid grid-cols-1 gap-3 lg:grid-cols-6 lg:gap-0">
        {process.steps.map((step, index) => {
          const isLast = index === process.steps.length - 1;

          return (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.38,
                delay: Math.min(index * 0.06, 0.3),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col"
            >
              <div className="flex h-full flex-col justify-between border-2 border-[var(--ink)] bg-[var(--paper)] p-5 lg:border-r-0 lg:last:border-r-2 lg:group-last:border-r-2"
                style={{
                  borderRightWidth: isLast ? "2px" : undefined,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-4xl font-black leading-none text-[var(--cobalt)]">
                    {step.number}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
                    {step.shortLabel}
                  </span>
                </div>

                <p className="mt-6 text-sm font-bold leading-snug text-[var(--ink)] sm:text-[15px]">
                  {step.title}
                </p>
              </div>

              {/* Mobile down arrow */}
              {!isLast && (
                <div
                  aria-hidden="true"
                  className="flex justify-center py-1 text-[var(--ink)] lg:hidden"
                >
                  <ArrowDown className="h-4 w-4" />
                </div>
              )}

              {/* Desktop right arrow connector */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute top-1/2 -right-3 z-10 h-6 w-6 -translate-y-1/2 items-center justify-center border-2 border-[var(--ink)] bg-[var(--tape)] text-[var(--ink)]"
                >
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              )}
            </motion.li>
          );
        })}
      </ol>
    </SectionWrap>
  );
}
