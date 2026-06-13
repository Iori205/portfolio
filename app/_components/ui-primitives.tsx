import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionShellProps = {
  id?: string;
  variant?: "narrow" | "default" | "wide" | "fullBleed";
  /** Use on standalone pages; homepage relies on .home-main gap */
  spaced?: boolean;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
};

const shellVariantClass: Record<
  NonNullable<SectionShellProps["variant"]>,
  string
> = {
  narrow: "void-shell void-shell--narrow",
  default: "void-shell",
  wide: "void-shell void-shell--wide w-full",
  fullBleed: "w-full",
};

export function SectionShell({
  id,
  variant = "default",
  spaced = false,
  className,
  innerClassName,
  children,
}: SectionShellProps) {
  const sectionClass = cn(spaced && "section-py", "w-full", className);

  if (variant === "fullBleed") {
    return (
      <section id={id} className={sectionClass}>
        {children}
      </section>
    );
  }

  return (
    <section id={id} className={sectionClass}>
      <div className={cn(shellVariantClass[variant], innerClassName)}>
        {children}
      </div>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  meta?: string;
  description?: string;
  trailing?: ReactNode;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  meta,
  description,
  trailing,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "section-header-block flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="space-y-3">
        <StatusEyebrow label={eyebrow} showDot={false} />
        <h2 className="section-title">
          {title}
          {meta ? <sup className="section-title-meta">{meta}</sup> : null}
        </h2>
        {description ? (
          <p className="void-copy max-w-xl text-[15px]">{description}</p>
        ) : null}
      </div>
      {trailing ? <div className="shrink-0">{trailing}</div> : null}
    </div>
  );
}

type StatusEyebrowProps = {
  label: string;
  showDot?: boolean;
  className?: string;
};

export function StatusEyebrow({
  label,
  showDot = true,
  className,
}: StatusEyebrowProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {showDot ? (
        <div className="h-[7px] w-[7px] bg-[#00ffc6]" aria-hidden />
      ) : null}
      <p className="void-eyebrow font-geist text-[10px] uppercase tracking-[0.24em]">
        {label}
      </p>
    </div>
  );
}

export function VoidCorners() {
  return (
    <>
      <div
        className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-white/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-white/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-white/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-white/20"
        aria-hidden
      />
    </>
  );
}

type VoidFrameProps = {
  children: ReactNode;
  className?: string;
};

export function VoidFrame({ children, className }: VoidFrameProps) {
  return (
    <div
      className={cn(
        "relative border border-[var(--void-border)] bg-transparent",
        className,
      )}
    >
      <VoidCorners />
      {children}
    </div>
  );
}
