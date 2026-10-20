import Image from "next/image";
import { BOOKING_URL, PILLARS } from "@/lib/content";

const ICONS: Record<(typeof PILLARS)[number]["icon"], React.ReactNode> = {
  lotus: (
    <>
      <path d="M24 34c-4-5-4-13 0-19 4 6 4 14 0 19z" />
      <path d="M24 34c-6-1-11-6-12-14 6 1 10 5 12 14z" />
      <path d="M24 34c6-1 11-6 12-14-6 1-10 5-12 14z" />
      <path d="M22 34c-7 1-13-1-17-6 6-2 12 0 17 6zM26 34c7 1 13-1 17-6-6-2-12 0-17 6z" />
    </>
  ),
  leaf: (
    <>
      <path d="M34 8C20 12 13 24 16 36c12-2 20-14 18-28z" />
      <path d="M33 10C26 20 20 30 12 42" />
    </>
  ),
  waves: (
    <>
      <path d="M6 18c6-4 10 4 16 0s10-4 16 0 6 2 6 2" />
      <path d="M6 25c6-4 10 4 16 0s10-4 16 0" />
      <path d="M6 32c6-4 10 4 16 0s10-4 16 0" />
      <path d="M36 12c4-1 7 1 6 4" />
    </>
  ),
};

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex flex-col overflow-hidden bg-paper pt-[var(--header-h)] lg:min-h-[100svh]">
      <div className="wrap relative grid flex-1 items-center gap-10 py-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14 lg:py-[clamp(24px,5svh,56px)] xl:gap-20">
        <div>
          {/* Frangipani accent: in normal flow above the title, so it never overlaps the section */}
          <Image
            src="/images/hero-flower.png"
            alt=""
            width={265}
            height={192}
            priority
            className="rise mb-5 h-auto w-[clamp(112px,15svh,150px)]"
          />
          <h1 className="rise text-plum-deep">
            <span className="block text-[clamp(3.5rem,min(9vw,14svh),7.5rem)] font-semibold leading-[.95] tracking-tight">As I Am</span>
            <span className="kicker mt-5 !text-[clamp(.85rem,1.5vw,1.15rem)] !tracking-[.28em]">Ubud Retreat Centre</span>
          </h1>
          <p className="rise mt-8 max-w-[34ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-snug text-ink/85" style={{ ["--d" as string]: ".15s" }}>
            A yoga and healing retreat of Limasan houses on the Juwuk Manis rice fields — a few minutes&rsquo; walk from central Ubud.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3 sm:gap-4" style={{ ["--d" as string]: ".3s" }}>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold max-sm:!px-5">
              Book a stay
            </a>
            <a href="#contact" className="btn btn-ghost max-sm:!px-5">
              Make an enquiry
            </a>
          </div>
        </div>

        <div className="rise photo aspect-[4/3] w-full shadow-[0_24px_60px_-30px_rgba(22,21,19,.35)] sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(320px,58svh,640px)]" style={{ ["--d" as string]: ".2s" }}>
          <Image
            src="/images/gallery/DJI_0027.jpeg"
            alt="Aerial view of the centre's Limasan roofs among palms and rice fields"
            fill
            priority
            sizes="(min-width:1280px) 1000px, (min-width:1024px) 60vw, 100vw"
            className="object-[58%_50%]"
          />
        </div>
      </div>

      <div className="relative border-t border-gold/25">
        <ul className="wrap grid md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <li
              key={p.from}
              className="flex gap-5 border-gold/25 py-6 md:my-[clamp(16px,3svh,24px)] md:px-6 md:py-1 lg:px-8 xl:px-12 md:first:!pl-0 [&:not(:first-child)]:border-t md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0"
              style={{ ["--d" as string]: `${0.5 + i * 0.35}s` }}
            >
              <svg viewBox="0 0 48 48" className="mt-1 h-12 w-12 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {ICONS[p.icon]}
              </svg>
              <div>
                <p className="text-[15px] text-taupe">
                  From <span className="pillar-from">{p.from}</span> to
                </p>
                <p className="pillar-to mt-1 text-[clamp(1.4rem,2vw,1.75rem)] font-semibold leading-tight text-plum-deep">{p.to}</p>
                <p className="mt-1 text-[15px] text-taupe">{p.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
