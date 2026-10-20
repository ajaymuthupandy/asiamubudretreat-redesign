"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BOOKING_URL, NAV } from "@/lib/content";
import { useScrollSpy } from "./useScrollSpy";

const SPY_IDS = ["home", ...NAV.map((n) => n.id)] as const;

export default function Header() {
  const active = useScrollSpy(SPY_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Drawer: lock scroll, Esc to close, trap focus, close on desktop resize.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const focusables = () =>
      Array.from(drawerRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []).concat(toggleRef.current ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === "Tab") {
        const f = focusables();
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow] duration-300 ${
          solid ? "bg-white shadow-[0_6px_24px_-12px_rgba(22,21,19,.18)]" : "bg-white/90 shadow-[0_1px_0_rgba(22,21,19,.05)] backdrop-blur"
        }`}
      >
        <div className="wrap flex h-full items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-3" aria-label="As I Am Ubud Retreat — back to top" onClick={() => setOpen(false)}>
            <Image src="/images/icon.png" alt="" width={56} height={56} priority className="h-12 w-12 lg:h-14 lg:w-14" />
            <span className="text-2xl font-semibold leading-none text-plum-deep lg:text-[1.75rem]">
              As I Am
              <span className="mt-1.5 block whitespace-nowrap text-xs font-medium uppercase tracking-[.22em] text-gold-ink lg:text-[13px]">Ubud Retreat</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-8">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={active === n.id ? "location" : undefined}
                    className={`hit relative whitespace-nowrap py-2 text-base xl:text-[1.0625rem] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform ${
                      active === n.id ? "text-plum-deep after:scale-x-100" : "text-ink/85 after:scale-x-0 hover:text-plum-deep hover:after:scale-x-100"
                    }`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold !min-h-10 !px-4 !text-[.9375rem] sm:!px-5">
              {/* Always visible: on phones it is the only one-tap route to booking */}
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book a stay</span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="relative grid h-11 w-11 place-items-center rounded-full text-plum-deep lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`absolute h-px w-6 bg-current transition-transform ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
              <span className={`absolute h-px w-6 bg-current transition-transform ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Kept outside <header> so the drawer is positioned against the viewport, not the header box. */}
      <div
        id="mobile-nav"
        ref={drawerRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-plum-deep lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between py-8">
          <ul>
            {NAV.map((n) => (
              <li key={n.id} className="border-b border-white/10">
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === n.id ? "location" : undefined}
                  className={`block py-4 text-3xl ${active === n.id ? "text-gold" : "text-white"}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-8 w-full" onClick={() => setOpen(false)}>
            Book a stay
          </a>
        </nav>
      </div>
    </>
  );
}
