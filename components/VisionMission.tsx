import { about } from "@/lib/content";
import { FadeUp, WordReveal } from "./motion";
import { Chip } from "./ui";

// Split the body copy into its two sentences: the first reads in ink, the second in muted tone.
const [lead, ...rest] = about.body.split(/(?<=\.)\s+/);
const tail = rest.join(" ");

export default function VisionMission() {
  return (
    <section id="vision" className="px-4 py-24 md:px-5 md:py-32">
      <FadeUp>
        <Chip>Vision &amp; Mission</Chip>
      </FadeUp>

      <WordReveal
        className="mt-6 max-w-[24ch] text-[clamp(1.9rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.035em]"
        stagger={0.025}
        parts={[
          { text: lead },
          { text: tail, className: "text-muted" },
        ]}
      />

      <div className="mt-16 border-t border-line pt-10 md:mt-24">
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <FadeUp delay={0}>
            <p className="mono flex items-center gap-3 text-ink">
              <span className="text-accent">01</span>
              <span>Vision</span>
            </p>
            <p className="mt-5 max-w-[46ch] text-[clamp(1rem,1.3vw,1.2rem)] leading-relaxed text-muted-2">
              {about.vision}
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="mono flex items-center gap-3 text-ink">
              <span className="text-accent">02</span>
              <span>Mission</span>
            </p>
            <p className="mt-5 max-w-[46ch] text-[clamp(1rem,1.3vw,1.2rem)] leading-relaxed text-muted-2">
              {about.mission}
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
