import Image from "next/image";
import { ceo, company, heroStats } from "@/lib/content";
import { Counter, FadeUp, HeroParallax, WordReveal } from "./motion";
import { Arrow, ArrowButton, Chip } from "./ui";

export default function Hero() {
  return (
    <section id="home" className="p-2">
      <div className="relative isolate flex min-h-[max(760px,100svh)] flex-col overflow-hidden rounded-[10px] bg-coal text-white">
        {/* Background image with parallax */}
        <HeroParallax>
          <Image
            src="/images/ext-villa-night-1.jpg"
            alt="Modern villa facade at night designed by Concord Plus"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </HeroParallax>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

        <div className="relative flex flex-1 flex-col px-5 pb-6 pt-32 md:px-8 md:pt-36">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <WordReveal
              as="h1"
              immediate
              delay={0.35}
              className="display max-w-[15ch] text-[clamp(3rem,7.4vw,7rem)]"
              parts={[
                { text: "Spaces designed", className: "text-white/55", br: true },
                { text: "with vision." },
              ]}
            />
            <FadeUp immediate delay={0.9} className="lg:mt-3">
              <Chip tone="glass">We are {company.name}</Chip>
            </FadeUp>
          </div>

          <div className="mt-auto flex flex-col gap-10 pt-16 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[480px]">
              <FadeUp immediate delay={1.0}>
                <p className="text-[17px] leading-[1.45] text-white/80 md:text-lg">
                  From the first concept sketch to the final handover — interior and exterior design,
                  high-end finishing, MEP and infrastructure works under one roof.
                </p>
              </FadeUp>
              <FadeUp immediate delay={1.12} className="mt-7 flex flex-wrap gap-3">
                <ArrowButton href="#contact">Talk to our team</ArrowButton>
                <ArrowButton href="#work" variant="glass">
                  View projects
                </ArrowButton>
              </FadeUp>
            </div>

            {/* CEO contact card */}
            <FadeUp immediate delay={1.3} y={40} className="w-full max-w-[380px]">
              <div className="overflow-hidden rounded-[8px] bg-white text-ink shadow-2xl shadow-black/30">
                <div className="flex items-center gap-4 p-4">
                  <div className="relative size-14 shrink-0">
                    <Image
                      src={ceo.photo}
                      alt={ceo.name}
                      fill
                      sizes="56px"
                      className="rounded-full object-cover object-top"
                    />
                    <span className="absolute bottom-0.5 right-0.5 size-3 rounded-full border-2 border-white bg-live" />
                  </div>
                  <div>
                    <p className="text-lg font-medium tracking-[-0.02em]">{ceo.name}</p>
                    <p className="mono mt-0.5 text-muted-2">{ceo.short}</p>
                  </div>
                </div>
                <div className="mono flex items-center justify-between border-t border-line px-4 py-3">
                  <span className="flex items-center gap-1.5 text-live">
                    <span className="pulse-dot">●</span> On WhatsApp
                  </span>
                  <span className="text-muted">Cairo, Egypt</span>
                </div>
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-stretch bg-ink text-white"
                >
                  <span className="mono flex flex-1 items-center px-4 py-4 text-[12px]">
                    Book a site visit
                  </span>
                  <span className="relative grid w-14 place-items-center overflow-hidden bg-accent transition-colors duration-300 group-hover:bg-accent-deep">
                    <Arrow className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-[250%]" />
                    <Arrow className="absolute -translate-x-[250%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
                  </span>
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Stat strip + ruler */}
          <FadeUp immediate delay={1.45} y={12} className="mt-10">
            <div className="mono grid grid-cols-2 gap-x-6 gap-y-3 text-white/55 md:grid-cols-4">
              {heroStats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <span className="text-white">
                    {"text" in s ? (
                      s.text
                    ) : (
                      <>
                        <Counter to={s.value!} />
                        {s.suffix}
                      </>
                    )}
                  </span>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="ruler mt-4 text-white" />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
