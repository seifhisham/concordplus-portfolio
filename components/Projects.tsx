"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/lib/content";
import { FadeUp, WordReveal } from "./motion";
import { ArrowButton, Chip } from "./ui";

const EASE = [0.16, 1, 0.3, 1] as const;
const filters = ["All", "Residential", "Commercial", "Exterior"] as const;
type Filter = (typeof filters)[number];

function chunk<T>(arr: T[], n: number) {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
  return out;
}

function Card({
  p,
  big = false,
}: {
  p: (typeof projects)[number];
  big?: boolean;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="group flex h-full flex-col"
    >
      <div
        className={`relative flex-1 overflow-hidden rounded-[8px] bg-coal-2 ${
          big ? "min-h-[380px] lg:min-h-[640px]" : "min-h-[260px]"
        }`}
      >
        <Image
          src={p.image}
          alt={p.alt}
          style={{ objectPosition: p.position }}
          fill
          sizes={big ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
      </div>
      <div className="flex items-start justify-between gap-4 pt-4 lg:min-h-20">
        <div>
          <h3 className={`font-medium tracking-[-0.03em] ${big ? "text-2xl md:text-[28px]" : "text-xl"}`}>
            {p.title}
          </h3>
          <p className="mono mt-1.5 text-white/45">{p.category}</p>
        </div>
        <span className="mono text-white/70">
          {String(projects.indexOf(p) + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const list =
    filter === "All" ? projects : projects.filter((p) => p.category === (filter as ProjectCategory));
  const groups = chunk(list, 3);

  return (
    <section id="work" className="bg-coal px-4 py-24 text-white md:px-5 md:py-32">
      <FadeUp>
        <Chip tone="dark">Selected work</Chip>
      </FadeUp>
      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <WordReveal
          className="display max-w-[20ch] text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.02]"
          parts={[
            { text: "Designed with vision," },
            { text: "delivered to the detail.", className: "text-white/45" },
          ]}
        />
        <FadeUp delay={0.15} className="flex max-w-[420px] flex-col items-start gap-6">
          <p className="text-[15px] leading-relaxed text-white/60">
            A selection of residential, commercial and exterior spaces designed and finished by our team.
          </p>
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-[6px] bg-white/5 p-1">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`mono relative rounded-[4px] px-3 py-2 transition-colors duration-300 ${
                  filter === f ? "text-ink" : "text-white/60 hover:text-white"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-[4px] bg-white"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </FadeUp>
      </div>

      <div className="mt-14 flex flex-col gap-12">
        <AnimatePresence mode="popLayout">
          {groups.map((g, gi) => {
            const flip = gi % 2 === 1;
            const [big, ...rest] = g;
            return (
              <motion.div
                layout
                key={`${filter}-${gi}`}
                className={`grid gap-x-2 gap-y-10 lg:grid-cols-[1.45fr_1fr] ${flip ? "lg:[direction:rtl]" : ""}`}
              >
                <div className="[direction:ltr]">
                  <Card p={big} big />
                </div>
                <div className="flex flex-col gap-10 [direction:ltr]">
                  {rest.map((p) => (
                    <Card key={p.title} p={p} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <FadeUp className="mt-16 flex justify-center">
        <ArrowButton href="#contact" variant="light">
          Start your project
        </ArrowButton>
      </FadeUp>
    </section>
  );
}
