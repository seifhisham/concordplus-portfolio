"use client";

import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";
import { ceo, company } from "@/lib/content";
import { FadeUp, WordReveal } from "./motion";
import { Arrow, ArrowButton, Chip } from "./ui";

const field =
  "w-full border-b border-white/15 bg-transparent pb-3 pt-2 text-[15px] text-white outline-none transition-colors duration-300 placeholder:text-white/35 focus:border-accent";

function Label({ children }: { children: ReactNode }) {
  return <span className="mono block text-white/45">{children}</span>;
}

function InfoRow({ href, label, value, icon }: { href: string; label: string; value: string; icon: ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="group flex items-center gap-4 border-t border-white/10 py-4"
    >
      <span className="grid size-10 place-items-center rounded-[6px] bg-white/10 transition-colors duration-300 group-hover:bg-accent">
        {icon}
      </span>
      <span className="flex-1">
        <span className="mono block text-white/45">{label}</span>
        <span className="block text-[15px]">{value}</span>
      </span>
      <span className="mono text-white/40 transition-transform duration-300 group-hover:translate-x-1">↗</span>
    </a>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Email: ${d.get("email")}`,
      `Project type: ${d.get("type")}`,
      `Service: ${d.get("service")}`,
      "",
      `${d.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${company.emails[0]}?subject=${encodeURIComponent(
      "Project enquiry — " + d.get("name"),
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="px-2 pb-24">
      <div className="grid gap-12 rounded-[10px] bg-coal px-5 py-14 text-white md:px-10 md:py-16 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <FadeUp>
            <Chip tone="dark">Get in touch</Chip>
          </FadeUp>
          <WordReveal
            className="display mt-8 text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.98]"
            parts={[{ text: "Have a project?", br: true }, { text: "Let's design your space.", className: "text-white/45" }]}
          />
          <FadeUp delay={0.1}>
            <p className="mt-6 max-w-[440px] text-[15px] leading-relaxed text-white/60">
              Tell us about your space, your vision and your site. Our architects and engineers will get
              back to you to plan the next step.
            </p>
          </FadeUp>
          <FadeUp delay={0.15} className="mt-8 w-full max-w-[380px]">
            <div className="overflow-hidden rounded-[8px] bg-white text-ink shadow-2xl shadow-black/30">
              <div className="flex items-center gap-4 p-4">
                <div className="relative size-14 shrink-0">
                  <Image
                    src={ceo.photo}
                    alt={ceo.name}
                    fill
                    sizes="56px"
                    className="rounded-full object-cover object-top"
                  />
                  <span className="absolute bottom-0.5 right-0.5 size-3 rounded-full border-2 border-white bg-live" />
                </div>
                <div>
                  <p className="text-lg font-medium tracking-[-0.02em]">{ceo.name}</p>
                  <p className="mono mt-0.5 text-muted-2">{ceo.short}</p>
                </div>
              </div>
              <div className="mono flex items-center justify-between border-t border-line px-4 py-3">
                <span className="flex items-center gap-1.5 text-live">
                  <span className="pulse-dot">●</span> On WhatsApp
                </span>
                <span className="text-muted">Cairo, Egypt</span>
              </div>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-stretch bg-ink text-white"
              >
                <span className="mono flex flex-1 items-center px-4 py-4 text-[12px]">Book a site visit</span>
                <span className="relative grid w-14 place-items-center overflow-hidden bg-accent transition-colors duration-300 group-hover:bg-accent-deep">
                  <Arrow className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-[250%]" />
                  <Arrow className="absolute -translate-x-[250%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
                </span>
              </a>
            </div>
          </FadeUp>
          <FadeUp delay={0.2} className="mt-8">
            <InfoRow
              href={`mailto:${company.emails[0]}`}
              label="Email"
              value={company.emails[0]}
              icon={
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              }
            />
            <InfoRow
              href={company.phoneHref}
              label="Call"
              value={company.phone}
              icon={
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              }
            />
            <InfoRow
              href={company.mapsUrl}
              label="Office"
              value="Midan Al Nafoura, Al Mokattam, Cairo"
              icon={
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              }
            />
          </FadeUp>
        </div>

        <FadeUp delay={0.15} className="flex flex-col">
          <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2">
            <label className="block">
              <Label>Full name</Label>
              <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
            </label>
            <label className="block">
              <Label>Email</Label>
              <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
            </label>
            <label className="block">
              <Label>Project type</Label>
              <select name="type" required defaultValue="" className={field}>
                <option value="" disabled>
                  Select a type
                </option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Hospitality</option>
                <option>Exterior / Infrastructure</option>
              </select>
            </label>
            <label className="block">
              <Label>Service</Label>
              <select name="service" required defaultValue="" className={field}>
                <option value="" disabled>
                  Select a service
                </option>
                <option>Architecture &amp; Interior Design</option>
                <option>High-End Finishing</option>
                <option>Implementation &amp; Construction</option>
                <option>MEP Works</option>
                <option>Infrastructure &amp; External Works</option>
                <option>Supervision &amp; Restoration</option>
              </select>
            </label>
            <label className="block sm:col-span-2">
              <Label>About the project</Label>
              <textarea
                name="message"
                rows={4}
                placeholder="Location, size, timeline — anything we should know…"
                className={`${field} resize-none`}
              />
            </label>
            <div className="flex flex-col-reverse items-start justify-between gap-4 sm:col-span-2 sm:flex-row sm:items-center">
              <p className="mono text-white/45">
                {sent ? "Opening your email app…" : "Or message us directly on WhatsApp."}
              </p>
              <ArrowButton type="submit" variant="light">
                Send request
              </ArrowButton>
            </div>
          </form>
          <div className="mt-auto flex justify-end pt-8">
            <a
              href="/company-profile.pdf"
              download
              className="mono inline-flex min-h-11 items-center gap-3 rounded-[6px] bg-accent px-4 py-2 text-ink transition-colors hover:bg-accent-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Download Company Profile
              <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
              </svg>
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
