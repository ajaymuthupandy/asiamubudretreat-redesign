import Image from "next/image";
import { BOOKING_URL, CONTACTS, EMAIL, NAV, SOCIAL } from "@/lib/content";
import CurrentYear from "./CurrentYear";

const social =
  "hit grid h-10 w-10 place-items-center rounded-full border border-white/25 transition-colors hover:border-gold hover:text-gold";

export default function Footer() {
  return (
    <footer className="bg-plum-deep text-white/80">
      <div className="wrap flex flex-col gap-6 py-7 lg:flex-row [@media(max-height:820px)]:lg:py-4 lg:items-center lg:justify-between lg:gap-10">
        <a href="#home" className="flex shrink-0 items-center gap-3" aria-label="As I Am Ubud Retreat — back to top">
          <Image src="/images/icon.png" alt="" width={48} height={48} className="h-12 w-12" />
          <span className="text-xl font-semibold leading-none text-white">
            As I Am
            <span className="mt-1 block text-xs font-medium uppercase tracking-[.22em] text-gold-pale">Ubud Retreat</span>
          </span>
        </a>

        {/* Same type as the header menu */}
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="hit text-[1.0625rem] text-white/85 transition-colors hover:text-gold-pale">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}>
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={social}>
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
              <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
            </svg>
          </a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold ml-2 !min-h-11 !px-6">
            Book a stay
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-1 py-4 text-sm text-white/75 md:flex-row md:items-center md:justify-between md:gap-6 [@media(max-height:820px)]:lg:py-3">
          <p>
            Juwuk Manis, behind Ubud Palace, Bali ·{" "}
            <a href={`mailto:${EMAIL}`} className="hit hover:text-white">{EMAIL}</a> ·{" "}
            <a href={`tel:${CONTACTS[0].phone.replace(/\s/g, "")}`} className="hit whitespace-nowrap hover:text-white">{CONTACTS[0].phone}</a>
          </p>
          <p className="shrink-0">© <CurrentYear buildYear={new Date().getFullYear()} /> As I Am Ubud Retreat</p>
        </div>
      </div>
    </footer>
  );
}
