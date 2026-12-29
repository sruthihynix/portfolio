"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { portfolio, type ProjectItem } from "@/src/content/portfolio";
import { FrameLabel, SectionWrap, SelectionHandles } from "./FigmaPrimitives";

function ArtboardPreview({ project }: { project: ProjectItem }) {
  const { preview, image, title } = project;

  if (image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ink)]">
        <Image
          src={image}
          alt={`${title} website preview`}
          fill
          sizes="(max-width: 768px) 100vw, 540px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-5 sm:p-6"
      style={{
        backgroundColor: preview.surface,
        color: preview.ink,
      }}
    >
      {/* Top browser/artboard chrome */}
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.1em]">
        <span className="inline-flex items-center gap-1.5" style={{ color: preview.muted }}>
          <span
            className="inline-block h-2 w-2"
            style={{ backgroundColor: preview.accent }}
          />
          {preview.tag}
        </span>
        <span className="font-mono" style={{ color: preview.muted }}>
          {preview.dimensions}
        </span>
      </div>

      {/* Stylized wireframe layout hint unique to each project */}
      <div className="relative z-10 my-auto grid grid-cols-12 items-end gap-3 py-3">
        <div className="col-span-8">
          <div
            className="mb-2 h-1.5 w-12"
            style={{ backgroundColor: preview.accent }}
          />
          <p className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-black uppercase leading-[0.88]">
            {title}
          </p>
          <p
            className="mt-2 max-w-[28ch] text-xs font-medium leading-snug"
            style={{ color: preview.muted }}
          >
            {project.category}
          </p>
        </div>

        <div className="col-span-4 flex flex-col gap-1.5">
          {preview.layout === "training" && (
            <>
              <div className="h-9 border border-white/20 bg-white/5" />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-7 border border-white/15 bg-white/10" />
                <div className="h-7" style={{ backgroundColor: preview.accent }} />
              </div>
            </>
          )}
          {preview.layout === "solar" && (
            <div className="grid grid-cols-3 gap-1">
              <div className="col-span-2 h-12 bg-white/15" />
              <div className="h-12" style={{ backgroundColor: preview.accent }} />
              <div className="col-span-3 h-5 border border-white/25" />
            </div>
          )}
          {preview.layout === "sustain" && (
            <div className="flex flex-col gap-1.5">
              <div className="h-11 rounded-tr-2xl bg-[#2d6a4f]/20 border border-[#2d6a4f]/30" />
              <div className="h-2.5 w-3/4 bg-[#2d6a4f]/40" />
              <div className="h-2.5 w-1/2 bg-[#2d6a4f]/25" />
            </div>
          )}
          {preview.layout === "fashion" && (
            <div className="grid grid-cols-2 gap-1.5">
              <div className="aspect-[3/4] border border-black/15 bg-black/5" />
              <div className="aspect-[3/4] bg-[#1b2fd1]/15 border border-[#1b2fd1]/30" />
            </div>
          )}
          {preview.layout === "energy" && (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-end gap-1 h-12">
                <div className="w-1/3 h-6 bg-white/20" />
                <div className="w-1/3 h-9 bg-white/30" />
                <div className="w-1/3 h-12" style={{ backgroundColor: preview.accent }} />
              </div>
              <div className="h-2 w-full bg-white/20" />
            </div>
          )}
        </div>
      </div>

      {/* Bottom artboard bar */}
      <div
        className="flex items-center justify-between border-t pt-2.5 text-[10px] font-bold uppercase tracking-[0.08em]"
        style={{
          borderColor:
            preview.surface === "#e6efe8" || preview.surface === "#f5efe9"
              ? "rgba(13,15,31,0.12)"
              : "rgba(255,255,255,0.15)",
          color: preview.muted,
        }}
      >
        <span>Frame {project.frameCode} · UI Preview</span>
        <span>{project.tools.join(" / ")}</span>
      </div>
    </div>
  );
}

export function AboutAndWork() {
  const { about, selectedWork } = portfolio;

  return (
    <SectionWrap id="work" className="bg-[var(--paper)] paper-grid-subtle">
      {/* About intro block */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 grid grid-cols-1 gap-8 border-b-2 border-[var(--ink)] pb-14 md:grid-cols-[240px_1fr] md:gap-10"
      >
        <div>
          <FrameLabel label={about.frameLabel} tone="light" />
          <h2 className="mt-4 font-display text-5xl font-black uppercase leading-[0.9] text-[var(--ink)] md:text-6xl">
            {about.heading}
          </h2>
        </div>

        <div>
          <p className="max-w-[62ch] text-lg font-medium leading-[1.6] text-[var(--ink)] sm:text-xl">
            {about.copy}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase tracking-[0.1em] text-[var(--cobalt)]">
              {about.sectorsLabel}:
            </span>
            {about.sectors.map((sector) => (
              <span
                key={sector}
                className="border border-[var(--ink)]/25 bg-white px-3 py-1 text-xs font-bold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Selected work heading */}
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <FrameLabel label={selectedWork.frameLabel} tone="light" />
          <h2 className="mt-4 font-display text-[clamp(3rem,8vw,5.5rem)] font-black uppercase leading-[0.9] text-[var(--ink)]">
            {selectedWork.heading}
          </h2>
        </div>
        <p className="max-w-[38ch] text-sm font-medium text-[var(--muted)] sm:text-base">
          {selectedWork.subheading}
        </p>
      </div>

      {/* Large editorial project cards */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
        {selectedWork.items.map((project, index) => {
          const isFeatured = index === 0;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.06, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative flex flex-col border-2 border-[var(--ink)] bg-white transition-colors duration-200 hover:border-[var(--cobalt)] ${
                isFeatured ? "md:col-span-2 md:grid md:grid-cols-[1.25fr_1fr]" : ""
              }`}
            >
              <SelectionHandles accent="cobalt" />

              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${project.linkLabel} (opens in a new tab)`}
                className="focus-on-light block overflow-hidden"
              >
                <ArtboardPreview project={project} />
              </a>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.08em]">
                    <span className="text-[var(--cobalt)]">{project.category}</span>
                    <span className="font-mono text-[var(--muted)]">
                      {project.tools.join(" · ")}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-4xl font-black uppercase leading-[0.95] text-[var(--ink)] sm:text-[42px]">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--ink)]/12 pt-4">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-on-light inline-flex items-center gap-1.5 text-sm font-bold text-[var(--cobalt)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
                  >
                    {project.isFigmaLink && (
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    )}
                    {project.linkLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <span className="font-mono text-[11px] font-bold text-[var(--muted)]">
                    #{project.frameCode}
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrap>
  );
}
