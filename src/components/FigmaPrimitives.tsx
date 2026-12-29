import type { ReactNode } from "react";

interface FrameLabelProps {
  label: string;
  tone?: "light" | "dark" | "cobalt";
  className?: string;
}

export function FrameLabel({
  label,
  tone = "light",
  className = "",
}: FrameLabelProps) {
  const toneClasses =
    tone === "dark"
      ? "text-[var(--tape)] border-white/25"
      : tone === "cobalt"
        ? "text-[var(--tape)] border-white/30"
        : "text-[var(--cobalt)] border-[var(--cobalt)]/35";

  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${toneClasses} ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 bg-current"
      />
      {label}
    </span>
  );
}

interface SelectionHandlesProps {
  accent?: "cobalt" | "tape";
}

export function SelectionHandles({ accent = "cobalt" }: SelectionHandlesProps) {
  const borderClass =
    accent === "tape"
      ? "!border-[var(--tape)] !bg-[var(--ink)]"
      : "!border-[var(--cobalt)] !bg-white";

  return (
    <>
      <span aria-hidden="true" className={`figma-handle figma-handle--tl ${borderClass}`} />
      <span aria-hidden="true" className={`figma-handle figma-handle--tr ${borderClass}`} />
      <span aria-hidden="true" className={`figma-handle figma-handle--bl ${borderClass}`} />
      <span aria-hidden="true" className={`figma-handle figma-handle--br ${borderClass}`} />
    </>
  );
}

interface SectionWrapProps {
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

export function SectionWrap({
  id,
  className = "",
  innerClassName = "",
  children,
}: SectionWrapProps) {
  return (
    <section id={id} className={`w-full scroll-mt-16 ${className}`}>
      <div
        className={`mx-auto w-full max-w-[1140px] px-5 py-16 sm:px-8 md:py-24 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
