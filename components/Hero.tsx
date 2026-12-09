"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import HeroFilm from "./HeroFilm";
import { FadeUp, HeroParallax, WordReveal } from "./motion";
import { Arrow, ArrowButton } from "./ui";

export default function Hero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Reveal the content promptly even when the poster is still showing.
    const timeout = window.setTimeout(() => setReady(true), 1000);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <section id="home" className="h-svh p-2 md:min-h-[34rem]">
      <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[10px] bg-coal text-white">
        <HeroParallax>
          <Image
            src="/images/ext-villa-night-1.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </HeroParallax>
        <HeroFilm onPlaying={() => setReady(true)} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,.94),rgba(0,0,0,.78)_31%,rgba(0,0,0,.22)_55%,transparent_70%)] md:bg-[linear-gradient(to_top,rgba(0,0,0,.78),rgba(0,0,0,.2)_28%,transparent_58%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(0,0,0,.85),rgba(0,0,0,.66)_37%,rgba(0,0,0,.14)_57%,transparent_74%)] md:block" />

        <div className="relative flex flex-1 flex-col items-start justify-end px-5 pb-24 pt-24 md:justify-center md:px-10 md:py-24 lg:px-12 xl:px-16">
          <WordReveal
            as="h1"
            immediate
            ready={ready}
            delay={0.28}
            className="display text-[clamp(2rem,10.4vw,3.75rem)] md:text-[clamp(2.8rem,4.4vw,5rem)]"
            parts={[
              { text: "Spaces designed", br: true },
              { text: "with vision.", className: "text-white/85" },
            ]}
          />
          <FadeUp immediate ready={ready} delay={0.45} y={10}>
            <p className="mt-4 text-[15px] text-white/85 md:mt-5 md:text-base">
              MEP, high-end finishing and infrastructure.
            </p>
          </FadeUp>
          <FadeUp immediate ready={ready} delay={0.6} y={10} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 md:mt-7">
            <ArrowButton href="#contact">Talk to our team</ArrowButton>
            <a href="#work" className="mono py-2 text-white underline decoration-white/60 underline-offset-4 hover:decoration-white">
              View projects
            </a>
          </FadeUp>
        </div>

        <FadeUp immediate ready={ready} delay={0.8} y={6} className="absolute bottom-7 left-10 hidden md:block lg:left-12 xl:left-16">
          <a href="#highlights" className="mono inline-flex items-center gap-2 py-2 text-white/85 hover:text-white">
            Scroll
            <span className="motion-safe:animate-[hero-scroll_2.6s_ease-in-out_infinite]">
              <Arrow className="rotate-90" />
            </span>
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
