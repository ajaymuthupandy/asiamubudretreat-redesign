"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY } from "@/lib/content";

// A one-screen mosaic: one large photo and six around it. The viewer still steps through all of GALLERY.
// Only photos not already shown in another section, so nothing repeats on the page.
const FEATURED = [6, 2, 1, 3, 9, 14, 4];
// Focal points so crops keep people and rooflines in frame.
const POS: Record<number, string> = {
  1: "object-[45%_50%]",
  6: "object-[55%_50%]",
  14: "object-[40%_50%]",
};

export default function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setIndex(i);
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + GALLERY.length) % GALLERY.length)), []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => {
      setIndex(null);
      document.documentElement.style.overflow = "";
      triggerRef.current?.focus();
    };
    dlg.addEventListener("keydown", onKey);
    dlg.addEventListener("close", onClose);
    return () => {
      dlg.removeEventListener("keydown", onKey);
      dlg.removeEventListener("close", onClose);
    };
  }, [step]);

  // Swipe left/right on touch screens
  const onTouchStart = (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  const current = index !== null ? GALLERY[index] : null;
  const arrow =
    "grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-ink/60 text-2xl leading-none text-white transition-colors hover:border-gold hover:text-gold";

  return (
    <section id="gallery" className="section screen seam bg-cream">
      <div className="wrap flex flex-1 flex-col lg:max-h-[860px]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="title text-plum-deep">Gallery</h2>
            <span className="kicker mt-4">Life at the centre</span>
            <p className="mt-4 max-w-[38ch] text-lg leading-snug text-ink/75">The place where your heart and soul feel truly at home.</p>
          </div>
          <button type="button" onClick={(e) => open(0, e.currentTarget)} className="btn btn-ghost">
            View all {GALLERY.length} photos
          </button>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:mt-10 lg:min-h-[380px] lg:flex-1 lg:grid-cols-4 lg:grid-rows-3">
          {FEATURED.map((i, n) => {
            const g = GALLERY[i];
            const lead = n === 0;
            return (
              <li key={g.src} className={`photo lg:aspect-auto ${lead ? "col-span-2 aspect-[3/2] lg:row-span-3" : "aspect-[4/3]"}`}>
                <button
                  type="button"
                  onClick={(e) => open(i, e.currentTarget)}
                  className="group absolute inset-0 block h-full w-full"
                  aria-label={`Open photo: ${g.alt}`}
                >
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes={lead ? "(min-width:1024px) 1080px, 100vw" : "(min-width:1024px) 25vw, 50vw"}
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${POS[i] ?? ""}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Opaque viewer: nothing from the page shows through, photo uses the full width on phones */}
      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-white"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <span className="text-sm text-white/75">
                {index! + 1} / {GALLERY.length}
              </span>
              <button type="button" onClick={close} className="grid h-11 w-11 place-items-center text-3xl leading-none" aria-label="Close photo viewer" autoFocus>
                ×
              </button>
            </div>
            <div
              className="relative mx-auto w-full max-w-6xl flex-1 sm:px-20"
              onClick={(e) => e.target === e.currentTarget && close()}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div className="relative h-full w-full">
                <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </div>
              <button type="button" onClick={() => step(-1)} className={`${arrow} absolute left-4 top-1/2 hidden -translate-y-1/2 sm:grid`} aria-label="Previous photo">
                ‹
              </button>
              <button type="button" onClick={() => step(1)} className={`${arrow} absolute right-4 top-1/2 hidden -translate-y-1/2 sm:grid`} aria-label="Next photo">
                ›
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:justify-center">
              <button type="button" onClick={() => step(-1)} className={`${arrow} shrink-0 sm:hidden`} aria-label="Previous photo">
                ‹
              </button>
              <p className="text-center text-sm text-white/80">{current.alt}</p>
              <button type="button" onClick={() => step(1)} className={`${arrow} shrink-0 sm:hidden`} aria-label="Next photo">
                ›
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
