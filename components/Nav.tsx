"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { company, nav } from "@/lib/content";
import { ArrowButton } from "./ui";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Nav() {
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 0);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  // Highlight the link of the section currently in view
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-3 p-4 md:p-5 motion-safe:transition-[background-color,backdrop-filter] motion-safe:duration-200 ${
          scrolled ? "bg-white/80 backdrop-blur-lg" : ""
        }`}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      >
        <a
          href="#home"
          aria-label="Concord Plus — home"
          className="flex h-12 shrink-0 items-center rounded-[6px] bg-coal/85 px-3.5 backdrop-blur-md"
        >
          <Image
            src="/images/logo/concord-plus-wordmark.svg"
            alt=""
            width={5729}
            height={755}
            loading="eager"
            className="h-auto w-[152px] md:w-[168px]"
          />
        </a>

        <div className="flex items-center gap-2">
          <nav
            aria-label="Main"
            className="hidden h-12 items-center gap-0.5 rounded-[6px] bg-coal/80 p-1.5 backdrop-blur-md lg:flex"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`relative flex h-full items-center gap-1.5 rounded-[4px] px-3 text-[13px] font-medium text-white transition-colors duration-300 ${
                  active === n.href ? "bg-white/15" : "hover:bg-white/8"
                }`}
              >
                {n.label}
                {n.count && (
                  <span className="mono rounded-[3px] bg-white/15 px-1 py-px text-[9px]">{n.count}</span>
                )}
              </a>
            ))}
          </nav>

          <span className="hidden sm:block">
            <ArrowButton href="#contact" variant="accent" className="h-12">
              Get in touch
            </ArrowButton>
          </span>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-12 place-items-center rounded-[6px] bg-coal/85 text-white backdrop-blur-md lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-300 ${
                  open ? "top-1/2 -rotate-45" : "top-full"
                }`}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-coal px-5 pb-8 pt-28 text-white lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <ul className="flex flex-col">
              {nav.map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.05 }}
                  className="border-b border-white/10"
                >
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-4xl font-medium tracking-[-0.04em]"
                  >
                    {n.label}
                    {n.count && <span className="mono text-white/50">{n.count}</span>}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-col gap-4">
              <p className="mono text-white/50">{company.phone}</p>
              <ArrowButton
                href="#contact"
                variant="accent"
                className="w-full justify-between"
                onClick={() => setOpen(false)}
              >
                Get in touch
              </ArrowButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
