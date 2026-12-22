import Image from "next/image";
import { about, celestaHillsVillaStat, ceo, emaarVillaStat } from "@/lib/content";
import { Bar, Counter, FadeUp, ParallaxLayer, WordReveal } from "./motion";
import { ArrowButton, Chip } from "./ui";

export default function About() {
  return (
    <section id="about" className="px-4 pb-24 pt-28 md:px-5 md:pt-36">
      <div className="grid gap-8 lg:grid-cols-[1fr_2.6fr]">
        <FadeUp>
          <Chip>About Concord Plus</Chip>
        </FadeUp>
        <WordReveal
          className="max-w-[24ch] text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.035em]"
          stagger={0.025}
          parts={[
            { text: about.lead },
            {
              text: "Our architects, interior designers and engineers deliver spaces that match each client's needs, vision and site.",
              className: "text-muted",
            },
          ]}
        />
      </div>

      <div className="mt-16 grid gap-2 lg:grid-cols-[1fr_1.55fr] md:mt-24">
        {/* Stats card */}
        <FadeUp className="@container flex flex-col rounded-[10px] bg-coal p-6 text-white md:p-8">
          <div className="mono flex justify-between text-white/70">
            <span className="text-white">Villas handed over</span>
            <span>Celesta Hills</span>
          </div>
          <p className="mt-6 flex items-start text-[clamp(6rem,11vw,9.5rem)] font-medium leading-[0.85] tracking-[-0.06em]">
            <Counter to={celestaHillsVillaStat.value} />
            <span className="text-[0.4em] leading-none text-accent">{celestaHillsVillaStat.suffix}</span>
          </p>

          <div className="my-10 space-y-5">
            <div>
              <div className="mono mb-2 flex justify-between gap-3 [&>span:last-child]:shrink-0">
                <span>Water &amp; irrigation network</span>
                <span>3,000 m</span>
              </div>
              <Bar pct={100} className="bg-white/15! text-accent" />
            </div>
            <div>
              <div className="mono mb-2 flex justify-between gap-3 [&>span:last-child]:shrink-0 text-white/70">
                <span>Rock &amp; steel boundary fence</span>
                <span>1,160 m</span>
              </div>
              <Bar pct={38.7} className="bg-white/15! text-accent" />
            </div>
          </div>

          <div className="mt-auto grid grid-cols-2 gap-6 border-t border-white/15 pt-6 @min-[38rem]:grid-cols-[1fr_1fr_auto]">
            <div>
              <p className="text-3xl font-medium tracking-[-0.04em]">
                <Counter to={emaarVillaStat.value} />{emaarVillaStat.suffix}
              </p>
              <p className="mono mt-1 text-white/70">{emaarVillaStat.label}</p>
            </div>
            <div>
              <p className="text-3xl font-medium tracking-[-0.04em]">
                <Counter to={7} />+
              </p>
              <p className="mono mt-1 text-white/70">Partner developers</p>
            </div>
            <ArrowButton
              href="#contact"
              variant="accent"
              className="col-span-2 min-h-12 justify-between self-center @min-[38rem]:col-span-1"
            >
              Talk to our team
            </ArrowButton>
          </div>
        </FadeUp>

        {/* Image card with CEO pull quote */}
        <FadeUp delay={0.1} className="relative min-h-[520px] overflow-hidden rounded-[10px] bg-coal text-white">
          <ParallaxLayer distance={60} zoom={0.06}>
            <Image
              src="/images/projects/pkg-48a-45f/glass-balustrade-landing.webp"
              alt="Tiled upper landing with a glass balustrade around the stair opening"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </ParallaxLayer>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <div className="max-w-[560px]">
              <p className="text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-[1.2] tracking-[-0.02em]">
                “{ceo.pull}”
              </p>
              <p className="mt-4 text-[15px] text-white/70">{ceo.name}</p>
              <p className="mono mt-1 text-white/50">{ceo.short}</p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
