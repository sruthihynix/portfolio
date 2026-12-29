"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { portfolio } from "@/src/content/portfolio";
import { FrameLabel, SectionWrap } from "./FigmaPrimitives";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ContactFooter() {
  const { contact, hero } = portfolio;

  return (
    <footer id="contact" className="w-full scroll-mt-16 bg-[var(--cobalt)] text-white">
      <SectionWrap innerClassName="pb-12 pt-16 md:pb-14 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <FrameLabel label={contact.frameLabel} tone="cobalt" />

          <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(3.2rem,9vw,6.2rem)] font-black uppercase leading-[0.88] text-white">
            {contact.heading}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/25 pt-8 sm:grid-cols-2">
          {contact.links.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              {...(item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.38,
                delay: Math.min(idx * 0.06, 0.24),
                ease: EASE_OUT,
              }}
              className="group flex items-center justify-between gap-4 border border-white/25 bg-white/[0.04] p-5 transition-colors duration-150 hover:border-[var(--tape)] hover:bg-white/[0.09]"
            >
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--tape)]">
                  {item.label}
                </span>
                <span className="mt-1 block break-words text-lg font-bold text-white sm:text-xl">
                  {item.value}
                </span>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-white/70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tape)]"
                aria-hidden="true"
              />
            </motion.a>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/20 pt-6 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2 font-bold">
            <MapPin className="h-4 w-4 text-[var(--tape)]" aria-hidden="true" />
            {contact.location}
          </p>

          <p className="text-white/75">
            © 2026 {hero.name}. All rights reserved.
          </p>
        </div>
      </SectionWrap>
    </footer>
  );
}
