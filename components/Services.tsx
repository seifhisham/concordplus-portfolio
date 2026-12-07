import Image from "next/image";
import { services } from "@/lib/content";
import { FadeUp, WordReveal } from "./motion";
import { ArrowButton, Chip, RoundArrow } from "./ui";

export default function Services() {
  return (
    <section id="services" className="bg-mist px-4 py-24 md:px-5 md:py-32">
      <FadeUp>
        <Chip className="bg-white">Our services</Chip>
      </FadeUp>
      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <WordReveal
          className="display max-w-[18ch] text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.02]"
          parts={[
            { text: "From drawing to keys," },
            { text: "one accountable team.", className: "text-muted" },
          ]}
        />
        <FadeUp delay={0.15} className="flex max-w-[400px] flex-col items-start gap-6">
          <p className="text-[15px] leading-relaxed text-muted-2">
            Integrated services that take a space from drawing to keys — designed, built and finished
            by one accountable team.
          </p>
          <ArrowButton href="#contact" variant="dark">
            Discuss your project
          </ArrowButton>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <FadeUp key={s.n} delay={(i % 3) * 0.08} as="article">
            <a
              href="#contact"
              className="group flex h-full flex-col rounded-[10px] bg-white p-2 transition-shadow duration-500 hover:shadow-xl hover:shadow-black/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <div className="mono flex justify-between">
                  <span className="text-accent">{s.n}</span>
                  <span className="text-muted">{s.tag}</span>
                </div>
                <h3 className="mt-4 text-[22px] font-medium tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-2">{s.text}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {s.chips.map((c) => (
                    <li key={c} className="rounded-[4px] bg-mist px-2 py-1 text-[12px] text-muted-2">
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="min-h-6 flex-1" />
                <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="mono">Explore</span>
                  <RoundArrow />
                </div>
              </div>
            </a>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
