import Image from "next/image";
import { BOOKING_URL, CENTRE_FACTS, CENTRE_INTRO, CENTRE_STATS, MISSION } from "@/lib/content";

export default function Centre() {
  return (
    <section id="centre" className="section screen seam bg-paper">
      {/* Mobile reads intro → photos → details. On desktop the photo block spans both text rows and
          stretches to exactly their height, so neither column is left with a hole. */}
      <div className="wrap grid gap-x-14 gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-6">
        <header className="lg:col-span-5 lg:col-start-8">
          <h2 className="title text-plum-deep">The Centre</h2>
          <span className="kicker mt-4">Limasan houses · Juwuk Manis</span>
          <p className="mt-5 max-w-[38ch] [@media(max-height:820px)]:mt-4 text-xl leading-snug text-ink/80 [@media(max-height:820px)]:text-lg">{CENTRE_INTRO}</p>
        </header>

        {/* The portrait pavilion photo leads at its natural orientation; two details stack beside it. */}
        <div className="grid grid-cols-5 grid-rows-2 gap-3 sm:gap-4 lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:min-h-[420px]">
          <div className="photo col-span-3 row-span-2 aspect-[3/4] lg:aspect-auto">
            <Image
              src="/images/centre.jpeg"
              alt="Open-air yoga shala with ‘As I Am’ written in purple petals"
              fill
              sizes="(min-width:1280px) 440px, (min-width:1024px) 34vw, 60vw"
              className="object-[50%_58%]"
            />
          </div>
          <div className="photo col-span-2">
            <Image src="/images/gallery/DSC03213.jpeg" alt="Pool and garden terraces lit at dusk" fill sizes="(min-width:1024px) 600px, 60vw" className="object-[30%_60%]" />
          </div>
          <div className="photo col-span-2">
            <Image src="/images/gallery/UBS05541.jpeg" alt="Standing meditation in the shala, facing the jungle" fill sizes="(min-width:1024px) 600px, 60vw" className="object-[45%_40%]" />
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {CENTRE_FACTS.map((f) => (
              <li key={f} className="border-t border-gold/30 py-3 text-[15px] [@media(max-height:820px)]:py-2 [@media(max-height:820px)]:text-sm leading-relaxed text-ink/75">
                {f}
              </li>
            ))}
          </ul>

          <dl className="mt-4 grid grid-cols-3 border-y border-gold/35">
            {CENTRE_STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end border-gold/35 py-4 pr-2 [@media(max-height:820px)]:py-3 [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-4">
                <dt className="mt-1 text-[13px] leading-snug text-taupe sm:text-sm">{s.label}</dt>
                <dd className="text-[clamp(1.2rem,2.2vw,1.6rem)] leading-none text-plum-deep">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-col gap-6 [@media(max-height:820px)]:mt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <p className="max-w-[30ch] text-lg leading-snug text-plum-deep">{MISSION}</p>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold shrink-0 self-start sm:self-auto">
              Book now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
