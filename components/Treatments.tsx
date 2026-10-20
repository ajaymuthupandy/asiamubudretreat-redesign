import Image from "next/image";
import { TREATMENTS } from "@/lib/content";
import EnquireLink from "./EnquireLink";

export default function Treatments() {
  return (
    <section id="treatments" className="section screen seam bg-paper">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-5 lg:flex lg:flex-col">
          <h2 className="title text-plum-deep">Treatments</h2>
          <span className="kicker mt-4">One-to-one healing</span>
          <p className="mt-6 max-w-sm text-lg leading-snug text-ink/80">
            Unhurried sessions in our private therapy room — never a rushed massage.
          </p>
          <a href="#contact" className="btn btn-ghost mt-7 self-start">Ask about a session</a>
          {/* Grows to end exactly where the treatment list ends */}
          <figure className="mt-8 hidden min-h-[180px] flex-1 lg:flex">
            <div className="photo w-full">
              <Image src="/images/gallery/UBS05531.jpeg" alt="Healer working with a guest seated in meditation" fill sizes="(min-width:1024px) 800px, 100vw" className="object-[38%_50%]" />
            </div>
          </figure>
        </div>

        <ul className="grid content-start sm:grid-cols-2 sm:gap-x-12 lg:col-span-7 lg:col-start-6 lg:mt-2">
          {TREATMENTS.map((t) => (
            <li key={t.title} className="flex flex-col border-t border-gold/35 pb-6 pt-4">
              <h3 className="text-xl font-semibold text-plum-deep lg:text-[1.375rem]">{t.title}</h3>
              <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ink/70">{t.text}</p>
              <EnquireLink
                interest={t.title}
                className="hit mt-3 self-start text-[15px] font-semibold text-gold-ink transition-colors hover:text-plum-deep"
              >
                Enquire →
              </EnquireLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
