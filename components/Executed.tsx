import Image from "next/image";
import { executedCompounds, otherExecutedWork, type ExecutedProject } from "@/lib/content";
import LoopVideo from "./LoopVideo";
import ProjectGallery from "./ProjectGallery";
import { FadeUp } from "./motion";
import { ArrowButton, Chip } from "./ui";

function ProjectCard({ project, compound }: { project: ExecutedProject; compound?: string }) {
  return (
    <FadeUp as="article">
      <div className="group relative flex h-full flex-col rounded-[10px] bg-white p-2">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[6px]">
          {project.video ? (
            <LoopVideo src={project.video} poster={project.image} label={project.alt} />
          ) : (
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes={compound ? "(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
              className="object-cover motion-safe:transition-transform motion-safe:duration-[1.2s] motion-safe:ease-[var(--ease-out-expo)] motion-safe:group-hover:scale-[1.06]"
            />
          )}
          <Chip className="absolute left-3 top-3 bg-white">{project.badge}</Chip>
        </div>
        <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
          <p className="mono text-muted-2">{project.ref}</p>
          <h4 className="mt-3 text-[22px] font-medium leading-tight tracking-[-0.03em]">{project.title}</h4>
          <p className="mt-2 text-[14px] leading-relaxed text-muted-2">{project.text}</p>
          {project.additionalWork && (
            <p className="mt-2 text-[14px] leading-relaxed text-muted-2">
              <span className="font-medium text-ink">Additional works.</span> {project.additionalWork}
            </p>
          )}
          <ProjectGallery
            title={compound ? `${compound} — ${project.title}` : project.title}
            reference={project.ref}
            gallery={project.gallery}
          />
        </div>
      </div>
    </FadeUp>
  );
}

export default function Executed() {
  return (
    <section id="executed" className="bg-mist px-4 py-24 md:px-5 md:py-32">
      <FadeUp>
        <Chip className="bg-white">On-site, delivered</Chip>
      </FadeUp>
      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <FadeUp>
          <h2 className="display max-w-[16ch] text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.02]">
            Executed with <span className="text-muted">Emaar Misr.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.15} className="flex max-w-[420px] flex-col items-start gap-6">
          <p className="text-[15px] leading-relaxed text-muted-2">
            On-site photos from architectural, finishing and MEP works across Emaar Misr&apos;s
            developments, grouped by compound and contract package.
          </p>
          <ArrowButton href="#contact" variant="dark">
            Work with us
          </ArrowButton>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-x-2 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
        {executedCompounds.map(({ title, location, packages }) => (
          <section key={title} aria-label={title} className={`flex flex-col ${packages.length > 1 ? "md:col-span-2" : ""}`}>
            <FadeUp className="mb-4 flex items-baseline gap-3">
              <h3 className="display text-2xl">{title}</h3>
              {location && <p className="mono text-muted-2">{location}</p>}
            </FadeUp>
            <div className={`grid flex-1 gap-2 ${packages.length > 1 ? "md:grid-cols-2" : ""}`}>
              {packages.map((project) => (
                <ProjectCard key={project.pkg} project={project} compound={title} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section aria-label="Other executed work" className="mt-12">
        <FadeUp><h3 className="display mb-4 text-2xl">Other executed work</h3></FadeUp>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {otherExecutedWork.map((project) => (
            <FadeUp key={project.title} as="article" className="rounded-[10px] bg-white p-5">
              <Chip>{project.badge}</Chip>
              <p className="mono mt-5 text-muted-2">{project.ref}</p>
              <h4 className="mt-3 text-[22px] font-medium leading-tight tracking-[-0.03em]">{project.title}</h4>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-2">{project.text}</p>
            </FadeUp>
          ))}
        </div>
      </section>
    </section>
  );
}
