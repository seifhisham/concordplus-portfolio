"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { company, faqs } from "@/lib/content";
import { FadeUp, WordReveal } from "./motion";
import { Chip } from "./ui";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-label="Questions" className="grid gap-12 px-4 py-24 md:px-5 md:py-32 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <FadeUp>
          <Chip>Help &amp; support</Chip>
        </FadeUp>
        <WordReveal
          className="display mt-6 text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.02]"
          parts={[{ text: "Questions," }, { text: "answered.", className: "text-muted" }]}
        />
        <FadeUp delay={0.1}>
          <p className="mt-6 max-w-[340px] text-[15px] leading-relaxed text-muted-2">
            Not answered here? Message our team on WhatsApp or give us a call.
          </p>
          <a href={company.phoneHref} className="group mt-8 inline-flex items-center gap-4">
            <span className="grid size-12 place-items-center rounded-full bg-accent text-white transition-transform duration-500 group-hover:rotate-[15deg]">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </span>
            <span>
              <span className="mono block text-muted">Call us</span>
              <span className="block text-xl font-medium tracking-[-0.02em]">{company.phone}</span>
            </span>
          </a>
        </FadeUp>
      </div>

      <ul className="border-t border-line">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <FadeUp as="li" key={f.q} delay={i * 0.06} className="border-b border-line">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-lg font-medium tracking-[-0.02em] md:text-xl">{f.q}</span>
                <span
                  className={`relative grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                    isOpen ? "bg-accent text-white" : "bg-mist"
                  }`}
                >
                  <span className="absolute h-[1.5px] w-3 bg-current" />
                  <span
                    className={`absolute h-3 w-[1.5px] bg-current transition-transform duration-300 ${
                      isOpen ? "scale-y-0" : ""
                    }`}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[60ch] pb-6 text-[15px] leading-relaxed text-muted-2">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </FadeUp>
          );
        })}
      </ul>
    </section>
  );
}
