import Image from "next/image";
import { ceo, emaarVillaStat, process } from "@/lib/content";
import { Counter, FadeUp, ParallaxLayer, WordReveal } from "./motion";
import { Chip } from "./ui";

export default function Process() {
  return (
    <>
      <section id="process" className="bg-coal px-4 pb-24 text-white md:px-5 md:pb-32">
        <div className="flex flex-col gap-6 border-t border-white/10 pt-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <FadeUp>
              <Chip tone="dark">How we work</Chip>
            </FadeUp>
            <WordReveal
              className="display mt-6 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]"
              parts={[{ text: "A clear path" }, { text: "from idea to handover.", className: "text-white/45" }]}
            />
          </div>
          <FadeUp delay={0.1}>
            <p className="max-w-[360px] text-[15px] leading-relaxed text-white/60">
              Engineering supervision at every stage — so what we draw is exactly what gets built.
            </p>
          </FadeUp>
        </div>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {process.map((s, i) => (
            <FadeUp as="li" key={s.step} delay={i * 0.1} className="border-t border-white/15 pt-5">
              <p className="mono text-accent">
                {s.step} — {s.label}
              </p>
              <h3 className="mt-5 text-[22px] font-medium tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/55">{s.text}</p>
            </FadeUp>
          ))}
        </ol>
      </section>

      {/* Full-bleed parallax statement with CEO word */}
      <section aria-label="A word from our CEO" className="relative isolate min-h-[720px] overflow-hidden bg-coal text-white">
        <ParallaxLayer distance={140} zoom={0.1}>
          <Image
            src="/images/int-cafe-1.jpg"
            alt="Café interior with textured wall by Concord Plus"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />

        <div className="relative flex min-h-[720px] flex-col justify-end gap-10 px-4 pb-10 pt-24 md:px-5 lg:flex-row lg:items-end lg:justify-between">
          <FadeUp>
            <p className="flex items-start text-[clamp(6rem,14vw,12rem)] font-medium leading-[0.8] tracking-[-0.06em]">
              <Counter to={emaarVillaStat.value} />
              <span className="text-[0.4em] leading-none text-accent">{emaarVillaStat.suffix}</span>
            </p>
            <p className="mono mt-4 text-white/70">{emaarVillaStat.label}</p>
          </FadeUp>

          <FadeUp delay={0.15} className="w-full max-w-[520px]">
            <figure className="rounded-[10px] bg-coal/70 p-6 backdrop-blur-xl md:p-8">
              <Chip tone="dark">A word from our CEO</Chip>
              <blockquote className="mt-6 text-[clamp(1.1rem,1.6vw,1.35rem)] font-medium leading-[1.3] tracking-[-0.02em]">
                “{ceo.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="relative size-10 overflow-hidden rounded-full">
                  <Image src={ceo.photo} alt="" fill sizes="40px" className="object-cover object-top" />
                </span>
                <span>
                  <span className="block text-[15px]">{ceo.name}</span>
                  <span className="mono block text-white/50">{ceo.role}</span>
                </span>
              </figcaption>
            </figure>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
