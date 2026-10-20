import Image from "next/image";
import Link from "next/link";
import { BOOKING_URL } from "@/lib/content";

export const metadata = { title: "Page not found — As I Am Ubud Retreat Centre" };

// Old links from the previous site land here, so give them a calm way back.
export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] flex-col items-center justify-center bg-paper px-[var(--gutter)] py-16 text-center">
      <Image src="/images/hero-flower.png" alt="" width={265} height={192} priority className="h-auto w-[140px]" />
      <p className="kicker mt-8">Page not found</p>
      <h1 className="title mt-4 text-plum-deep">This path leads nowhere</h1>
      <p className="mt-5 max-w-[42ch] text-lg leading-snug text-ink/75">
        The page you were looking for has moved or no longer exists. Everything about the retreat is on our home page.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3 sm:gap-4">
        <Link href="/" className="btn btn-gold max-sm:!px-5">Back to home</Link>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost max-sm:!px-5">Book a stay</a>
      </div>
      <Link href="/#contact" className="hit mt-6 text-plum-deep underline decoration-gold underline-offset-4">Contact us</Link>
    </main>
  );
}
