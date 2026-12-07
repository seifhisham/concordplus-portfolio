import { partners } from "@/lib/content";

const styles: Record<(typeof partners)[number]["style"], string> = {
  sans: "font-sans text-[22px] font-semibold tracking-[-0.04em]",
  serif: "font-serif text-[26px] italic",
  "sans-light": "font-sans text-[22px] font-normal tracking-[-0.02em]",
  mono: "font-mono text-[15px] font-medium tracking-[0.08em]",
  wide: "font-sans text-[17px] font-medium tracking-[0.28em]",
};

export default function Partners() {
  const row = [...partners, ...partners];
  return (
    <section aria-label="Trusted partners" className="pt-14">
      <p className="mono mx-auto w-fit rounded-[4px] bg-mist px-2.5 py-1.5 text-center">
        Our trusted partners
      </p>
      <div className="marquee relative mt-8 overflow-hidden border-y border-line [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee-track flex w-max">
          {row.map((p, i) => (
            <li
              key={i}
              aria-hidden={i >= partners.length}
              className="flex h-[104px] w-[240px] items-center justify-center border-r border-line text-ink/55 transition-colors duration-300 hover:text-ink"
            >
              <span className={styles[p.style]}>{p.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
