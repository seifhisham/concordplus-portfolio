import Image from "next/image";
import { executed } from "@/lib/content";
import { FadeUp, WordReveal } from "./motion";
import { ArrowButton, Chip } from "./ui";

export default function Executed() {
  return (
    <section id="executed" className="bg-mist px-4 py-24 md:px-5 md:py-32">
      <FadeUp>
        <Chip className="bg-white">On-site, delivered</Chip>
      </FadeUp>
      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <WordReveal
          className="display max-w-[16ch] text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.02]"
          parts={[{ text: "Executed with" }, { text: "Emaar Misr.", className: "text-muted" }]}
        />
        <FadeUp delay={0.15} className="flex max-w-[420px] flex-col items-start gap-6">
          <p className="text-[15px] leading-relaxed text-muted-2">
            Real photos from finishing works we executed — independently and in partnership with Eden
            Company — across Emaar Misr&apos;s flagship developments.
          </p>
          <ArrowButton href="#contact" variant="dark">
            Work with us
          </ArrowButton>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {executed.map((e, i) => (
          <FadeUp key={e.title} as="article" delay={(i % 3) * 0.08}>
            <div className="group flex h-full flex-col rounded-[10px] bg-white p-2">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[6px]">
                <Image
                  src={e.image}
                  alt={e.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                />
                <span className="mono absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-[4px] bg-white px-2 py-1">
                  <span className="size-1.5 rounded-full bg-accent" />
                  {e.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <p className="mono flex gap-3 text-muted">
                  <span>Emaar Misr</span>
                  <span>·</span>
                  <span>{e.ref}</span>
                </p>
                <h3 className="mt-3 text-[22px] font-medium leading-tight tracking-[-0.03em]">{e.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-2">{e.text}</p>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
