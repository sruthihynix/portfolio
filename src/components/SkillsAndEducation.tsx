"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/src/content/portfolio";
import { FrameLabel, SectionWrap } from "./FigmaPrimitives";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function SkillsAndEducation() {
  const { skills, education } = portfolio;

  return (
    <SectionWrap id="skills" className="bg-[var(--paper-alt)] paper-grid-subtle">
      {/* Skills & tools */}
      <div className="mb-16">
        <div className="mb-10">
          <FrameLabel label={skills.frameLabel} tone="light" />
          <h2 className="mt-4 font-display text-[clamp(3rem,8vw,5.2rem)] font-black uppercase leading-[0.9] text-[var(--ink)]">
            {skills.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.05, 0.25),
                ease: EASE_OUT,
              }}
              className="border-2 border-[var(--ink)] bg-white p-6 transition-colors duration-200 hover:border-[var(--cobalt)]"
            >
              <h3 className="font-display text-2xl font-black uppercase tracking-[0.02em] text-[var(--ink)]">
                {group.category}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="border-2 border-[var(--cobalt)] px-3 py-1.5 text-xs font-bold text-[var(--cobalt)] transition-colors duration-150 hover:bg-[var(--cobalt)] hover:text-white sm:text-[13px]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education & languages */}
      <div className="border-t-2 border-[var(--ink)] pt-14">
        <div className="mb-8">
          <FrameLabel label={education.frameLabel} tone="light" />
          <h2 className="mt-4 font-display text-[clamp(2.8rem,7vw,4.5rem)] font-black uppercase leading-[0.9] text-[var(--ink)]">
            {education.heading}
          </h2>
        </div>

        <div className="border-b-2 border-[var(--ink)]">
          {education.items.map((item, idx) => (
            <motion.div
              key={`${item.year}-${item.program}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: EASE_OUT,
              }}
              className="grid grid-cols-1 gap-2 border-t-2 border-[var(--ink)] py-6 md:grid-cols-[230px_1fr] md:gap-8"
            >
              <span className="font-display text-4xl font-black leading-none text-[var(--cobalt)]">
                {item.year}
              </span>
              <div>
                <h3 className="font-display text-3xl font-black uppercase leading-none text-[var(--ink)]">
                  {item.program}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--muted)] sm:text-base">
                  {item.institution}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Languages row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT }}
            className="grid grid-cols-1 gap-3 border-t-2 border-[var(--ink)] py-6 md:grid-cols-[230px_1fr] md:items-center md:gap-8"
          >
            <span className="font-display text-3xl font-black uppercase leading-none text-[var(--ink)]">
              {education.languagesLabel}
            </span>
            <ul className="flex flex-wrap gap-2">
              {education.languages.map((lang) => (
                <li
                  key={lang}
                  className="border-2 border-[var(--ink)] bg-[var(--tape)] px-4 py-1 text-sm font-bold text-[var(--ink)]"
                >
                  {lang}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </SectionWrap>
  );
}
