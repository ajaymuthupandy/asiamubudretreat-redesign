import Image from "next/image";
import { FACILITIES } from "@/lib/content";

// Focal points so people and furniture stay in frame in the tall desktop crops.
const POS = ["object-[50%_55%]", "object-[42%_45%]", "object-[50%_55%]", "object-[30%_50%]"];

export default function Facilities() {
  return (
    <section id="facilities" className="section screen seam bg-cream">
      <div className="wrap flex flex-1 flex-col lg:max-h-[860px]">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="title text-plum-deep">Spaces to practise, heal &amp; rest</h2>
            <span className="kicker mt-4">Four spaces, a few steps apart</span>
          </div>
          <p className="max-w-sm text-lg leading-snug text-ink/75 lg:col-span-4 lg:col-start-9">
            Everything happens under Limasan roofs and garden canopy.
          </p>
        </div>

        {/* Four spaces side by side. On desktop the photos fill whatever height the screen leaves, and a
            shared subgrid keeps every photo the same height however long its caption runs. */}
        <ul className="mt-8 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:mt-10 lg:flex-1 lg:grid-cols-4 lg:grid-rows-[1fr_auto_auto] lg:gap-x-5 lg:gap-y-0">
          {FACILITIES.map((f, i) => (
            <li key={f.title} className="flex flex-col lg:row-span-3 lg:grid lg:grid-rows-subgrid">
              <div className="photo aspect-[4/3] lg:aspect-auto lg:min-h-[200px]">
                <Image src={f.img} alt={f.alt} fill sizes="(min-width:1024px) 720px, (min-width:640px) 48vw, 100vw" className={POS[i]} />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-plum-deep lg:text-2xl">{f.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink/70">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
