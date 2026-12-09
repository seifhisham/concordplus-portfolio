"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { ExecutedProject } from "@/lib/content";
import { Arrow, Chip } from "./ui";

const controlClass = "grid size-11 place-items-center rounded-[6px] bg-white/10 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-accent";

export default function ProjectGallery({
  title,
  reference,
  gallery,
}: {
  title: string;
  reference: string;
  gallery: ExecutedProject["gallery"];
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const image = gallery[index];
  const hasNavigation = gallery.length > 1;

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = previousOverflow; };
  }, [open]);

  function move(step: number) {
    setIndex((current) => (current + step + gallery.length) % gallery.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (hasNavigation) move(event.key === "ArrowLeft" ? -1 : 1);
    }

    if (event.key === "Tab") {
      const buttons = event.currentTarget.querySelectorAll("button");
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      const focused = document.activeElement;
      if (event.shiftKey ? focused === first : focused === last) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label={`View gallery for ${title}, ${reference}`}
        aria-controls={id}
        aria-haspopup="dialog"
        className="mono mt-auto flex w-fit items-center gap-2 pt-5 text-ink after:absolute after:inset-0 after:z-10 after:rounded-[10px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent"
        onClick={() => {
          setIndex(0);
          setOpen(true);
          dialog.current?.showModal();
          closeButton.current?.focus();
        }}
      >
        View gallery <Arrow />
      </button>

      <dialog
        ref={dialog}
        id={id}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-reference`}
        aria-modal="true"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-coal text-white backdrop:bg-coal"
        onKeyDown={handleKeys}
        onClose={() => {
          swipeStart.current = null;
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="mx-auto grid h-full max-w-[1600px] grid-rows-[auto_minmax(12rem,1fr)_auto] gap-3 px-4 py-4 md:gap-5 md:px-8 md:py-6">
          <header className="flex items-start justify-between gap-3">
            <div>
              <span id={`${id}-reference`}><Chip tone="dark">{reference}</Chip></span>
              <h2 id={`${id}-title`} className="display mt-2 text-2xl md:text-3xl">{title}</h2>
            </div>
            <button
              ref={closeButton}
              type="button"
              aria-label="Close gallery"
              className={`${controlClass} shrink-0`}
              onClick={() => dialog.current?.close()}
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none">
                <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </header>

          <div
            className="relative min-h-0 touch-pan-y touch-pinch-zoom overflow-hidden rounded-[6px] bg-coal-2"
            onPointerDown={(event) => {
              if (event.pointerType === "touch" && event.isPrimary && hasNavigation) {
                swipeStart.current = { x: event.clientX, y: event.clientY };
              }
            }}
            onPointerUp={(event) => {
              if (event.pointerType !== "touch" || !event.isPrimary) return;
              const start = swipeStart.current;
              swipeStart.current = null;
              if (!start) return;
              const dx = event.clientX - start.x;
              const dy = event.clientY - start.y;
              if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1);
            }}
            onPointerCancel={() => { swipeStart.current = null; }}
          >
            {open && (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1600px) 1536px, calc(100vw - 2rem)"
                loading="lazy"
                className="pointer-events-none object-contain"
              />
            )}
          </div>

          <footer className="grid min-h-11 grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-3">
            {hasNavigation && (
              <button type="button" aria-label="Previous image" className={controlClass} onClick={() => move(-1)}>
                <Arrow className="rotate-180" />
              </button>
            )}
            <div className="col-start-2 text-center" role="status" aria-atomic="true">
              <p className="mono text-white/75">{index + 1} / {gallery.length}</p>
              {open && <span className="sr-only">{image.alt}</span>}
              {image.caption && <p className="mt-1 text-sm text-white/85">{image.caption}</p>}
            </div>
            {hasNavigation && (
              <button type="button" aria-label="Next image" className={controlClass} onClick={() => move(1)}>
                <Arrow />
              </button>
            )}
          </footer>
        </div>
      </dialog>
    </>
  );
}
