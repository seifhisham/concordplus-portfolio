import type { ReactNode } from "react";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={`size-3.5 ${className}`} aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

/** Small mono chip with an orange dot, e.g. "● ABOUT US". */
export function Chip({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "glass";
  className?: string;
}) {
  const tones = {
    light: "bg-mist text-ink",
    dark: "bg-white/10 text-white",
    glass: "bg-white/15 text-white backdrop-blur-md",
  };
  return (
    <span className={`mono inline-flex items-center gap-2 rounded-[4px] px-2.5 py-1.5 ${tones[tone]} ${className}`}>
      <span className="size-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

/**
 * Pill button with a square arrow box on the right. The arrow slides
 * through on hover (exits right, re-enters from the left).
 */
export function ArrowButton({
  href,
  children,
  variant = "light",
  className = "",
  external = false,
  download,
  type,
  onClick,
}: {
  href?: string;
  children: ReactNode;
  variant?: "light" | "dark" | "accent" | "glass" | "outline";
  className?: string;
  external?: boolean;
  download?: boolean;
  type?: "submit" | "button";
  onClick?: () => void;
}) {
  const v = {
    light: { wrap: "bg-white text-ink", box: "bg-ink text-white" },
    dark: { wrap: "bg-ink text-white", box: "bg-white text-ink" },
    accent: { wrap: "bg-accent text-white", box: "bg-white text-ink" },
    glass: { wrap: "bg-white/10 text-white backdrop-blur-md ring-1 ring-white/15", box: "bg-white text-ink" },
    outline: { wrap: "bg-transparent text-white ring-1 ring-white/25", box: "bg-white text-ink" },
  }[variant];

  const inner = (
    <>
      <span className="mono text-[12px]">{children}</span>
      <span className={`relative grid size-7 place-items-center overflow-hidden rounded-[4px] ${v.box}`}>
        <Arrow className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-[180%]" />
        <Arrow className="absolute -translate-x-[180%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
      </span>
    </>
  );
  const cls = `group inline-flex items-center gap-4 rounded-[6px] py-1.5 pl-4 pr-1.5 transition-[transform,background-color] duration-300 active:scale-[0.97] ${v.wrap} ${className}`;

  if (!href) {
    return (
      <button type={type ?? "button"} className={cls} onClick={onClick}>
        {inner}
      </button>
    );
  }
  return (
    <a
      href={href}
      download={download}
      className={cls}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {inner}
    </a>
  );
}

/** Round black arrow used on cards. */
export function RoundArrow({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`relative grid size-7 place-items-center overflow-hidden rounded-full transition-colors duration-300 ${
        dark ? "bg-white text-ink" : "bg-ink text-white group-hover:bg-accent"
      }`}
    >
      <Arrow className="size-3 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-[200%]" />
      <Arrow className="absolute size-3 -translate-x-[200%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
    </span>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  // Brand mark recreated as text so it works on light + dark backgrounds.
  return (
    <span className={`inline-flex items-baseline gap-[0.18em] font-semibold tracking-[-0.04em] ${className}`}>
      <span>Concord</span>
      <span className="text-accent">Plus</span>
    </span>
  );
}
