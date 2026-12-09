import Image from "next/image";
import { company, nav, services } from "@/lib/content";
import { FadeUp, WordReveal } from "./motion";
import { ArrowButton } from "./ui";

export default function Footer() {
  return (
    <footer className="px-2 pb-2">
      <div className="overflow-hidden rounded-[10px] bg-coal text-white">
        {/* CTA band */}
        <div className="flex flex-col gap-8 px-5 pb-6 pt-14 md:px-10 lg:flex-row lg:items-end lg:justify-between">
          <WordReveal
            className="display text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.02]"
            parts={[{ text: "Designed with vision.", br: true }, { text: "Delivered to the last detail.", className: "text-white/45" }]}
          />
          <FadeUp delay={0.1} className="flex flex-col items-start gap-4 lg:items-end">
            <p className="mono flex items-center gap-2 text-white/60">
              <span className="pulse-dot text-live">●</span> Based in Cairo, Egypt
            </p>
            <ArrowButton href={company.whatsapp} external variant="accent">
              WhatsApp us
            </ArrowButton>
          </FadeUp>
        </div>
        <div className="ruler mx-5 text-white md:mx-10" />

        {/* Columns */}
        <div className="grid gap-10 px-5 pt-14 sm:grid-cols-2 md:px-10 lg:grid-cols-[1.4fr_0.7fr_1fr_1.2fr]">
          <div>
            <Image
              src="/images/logo/logo-white.png"
              alt="Concord Plus — MEP · Finishing · Infra"
              width={600}
              height={341}
              className="h-16 w-auto"
            />
            <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed text-white/60">
              Egyptian construction and design company specialised in MEP works, high-end finishing and
              infrastructure solutions.
            </p>
          </div>
          <div>
            <p className="mono text-white/40">Pages</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-white/80 transition-colors hover:text-accent">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono text-white/40">Services</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {services.map((s) => (
                <li key={s.n}>
                  <a href="#services" className="text-white/80 transition-colors hover:text-accent">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono text-white/40">Office</p>
            <ul className="mt-4 space-y-2 text-[15px] text-white/80">
              <li>
                <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                  {company.address}
                </a>
              </li>
              <li>
                <a href={company.phoneHref} className="hover:text-accent">
                  {company.phone}
                </a>
              </li>
              {company.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="hover:text-accent">
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <div aria-hidden className="pointer-events-none select-none overflow-hidden px-3 pt-10">
          <p className="bg-gradient-to-b from-white/20 to-white/0 bg-clip-text text-center text-[22.5vw] font-semibold leading-[0.78] tracking-[-0.07em] text-transparent">
            CONCORD
          </p>
        </div>

        <div className="mono flex flex-col gap-4 border-t border-white/10 px-5 py-5 text-white/45 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between md:px-10">
          <span>© Concord Plus · {company.tagline}</span>
          <span>Website made by <span className="text-white/80">Arco Studio</span></span>
          <div className="flex gap-6">
            <a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              WhatsApp
            </a>
            <a href="#home" className="hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
