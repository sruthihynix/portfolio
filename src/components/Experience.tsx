"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/src/content/portfolio";
import { FrameLabel, SectionWrap } from "./FigmaPrimitives";

export function Experience() {
  const { experience } = portfolio;

  return (
    <SectionWrap id="experience" className="bg-[var(--paper)]">
      <div className="mb-10">
        <FrameLabel label={experience.frameLabel} tone="light" />
        <h2 className="mt-4 font-display text-[clamp(3rem,8vw,5.2rem)] font-black uppercase leading-[0.9] text-[var(--ink)]">
          {experience.heading}
        </h2>
      </div>

      <div className="border-b-2 border-[var(--ink)]">
        {experience.items.map((item, idx) => (
          <motion.article
            key={`${item.company}-${item.role}-${idx}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
            className="grid grid-cols-1 gap-4 border-t-2 border-[var(--ink)] py-7 md:grid-cols-[230px_1fr] md:gap-8 md:py-8"
          >
            <div>
              <p className="font-display text-3xl font-black uppercase leading-none text-[var(--cobalt)]">
                {item.period}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
                {item.location}
              </p>
            </div>

            <div>
              <h3 className="font-display text-3xl font-black uppercase leading-[0.95] text-[var(--ink)] sm:text-[36px]">
                {item.role},{" "}
                <span className="text-[var(--cobalt)]">{item.company}</span>
              </h3>

              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[var(--ink)]/90 sm:text-base">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--cobalt)]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrap>
  );
}
