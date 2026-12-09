import Image from "next/image";
import { executedCompounds, siteWork } from "@/lib/content";
import { FadeUp, WordReveal } from "./motion";
import { Chip } from "./ui";

export default function SiteWork() {
  const groups = executedCompounds.flatMap(({ title, packages }) => packages.flatMap((project) => {
    const photos = project.pkg ? siteWork[project.pkg] : undefined;
    return photos ? [{ title, project, photos }] : [];
  }));

  return (
    <section id="site-work" className="bg-coal px-4 py-24 text-white md:px-5 md:py-32">
      <FadeUp>
        <Chip tone="dark">Behind the finish</Chip>
      </FadeUp>
      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <WordReveal
          className="display max-w-[20ch] text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.02]"
          parts={[
            { text: "The work behind" },
            { text: "every handover.", className: "text-white/45" },
          ]}
        />
        <FadeUp delay={0.15} className="max-w-[420px]">
          <p className="text-[15px] leading-relaxed text-white/60">
            Real photos from our sites: the MEP rooms, risers and corridors most clients never see,
            finished to the same standard as the spaces they do.
          </p>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-4 lg:gap-x-2 lg:gap-y-0">
        {groups.map(({ title, project, photos }) => (
          <section
            key={project.pkg}
            aria-label={`${title} — ${project.title}`}
            className={`lg:row-span-2 lg:grid lg:grid-cols-subgrid lg:grid-rows-subgrid ${photos.length > 1 ? "lg:col-span-3" : ""}`}
          >
            <FadeUp className="mb-4 lg:col-span-full">
              <h3 className="display text-2xl">{title}</h3>
              <p className="mono mt-2 text-white/65">{project.ref} · {project.title}</p>
            </FadeUp>
            <div className="grid grid-cols-2 gap-2 lg:col-span-full lg:grid-cols-subgrid lg:self-start">
              {photos.map(({ image, label, alt }, i) => (
                <FadeUp key={image} delay={(i % 3) * 0.06}>
                  <div className="group relative aspect-[3/4] overflow-hidden rounded-[8px] bg-coal-2">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                    />
                    <span className="mono absolute bottom-3 left-3 rounded-[4px] bg-black/55 px-2 py-1 text-white backdrop-blur-sm">
                      {label}
                    </span>
                  </div>
                </FadeUp>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
