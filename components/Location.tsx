import { ADDRESS, LOCATION_LINES, MAP_EMBED, MAP_LINK } from "@/lib/content";

export default function Location() {
  return (
    <section id="location" className="@container seam grid bg-paper lg:min-h-[var(--screen)] lg:grid-cols-2">
      <div className="relative order-last mx-[var(--gutter)] mb-[var(--section-y)] min-h-[320px] overflow-hidden rounded-[14px] bg-stone lg:mr-0 lg:my-[clamp(24px,4.5svh,48px)] lg:ml-[max(var(--gutter),calc((100cqw-var(--wrap-max))/2+var(--gutter)))] lg:rounded-[14px] lg:order-first lg:min-h-[400px]">
        <iframe
          src={MAP_EMBED}
          title="Map showing As I Am Ubud Retreat in Juwuk Manis, Ubud"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[.35]"
        />
      </div>
      <div className="flex flex-col justify-center px-[var(--gutter)] py-[var(--section-y)] lg:pl-14 xl:pr-[max(var(--gutter),calc((100cqw-var(--wrap-max))/2+var(--gutter)))]">
        <h2 className="title text-plum-deep">Our Location</h2>
        <span className="kicker mt-4">Getting here</span>
        <ul className="mt-6">
          {LOCATION_LINES.map((l) => (
            <li key={l} className="border-b border-gold/30 py-3 text-lg text-ink/80 first:pt-0">
              {l}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <address className="not-italic">
            <span className="eyebrow block">Address</span>
            <span className="mt-1 block text-lg leading-snug text-plum-deep">
              {ADDRESS.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </span>
          </address>
          <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-ghost shrink-0 self-start sm:self-auto">
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
