import type { Metadata, Viewport } from "next";
import { Brygada_1918 } from "next/font/google";
import { ADDRESS, CONTACTS, EMAIL, SOCIAL } from "@/lib/content";
import "./globals.css";

// The "As I Am" wordmark is set in Brygada 1918 on the original site, so it is the site's only typeface.
// Variable font: one file covers every weight from 400 to 700. Upright only — no italics anywhere.
const brygada = Brygada_1918({
  subsets: ["latin"],
  style: ["normal"],
  variable: "--font-brygada",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://asiamubudretreat.com"),
  title: "As I Am Ubud Retreat Centre — Yoga & Healing Retreat in Ubud, Bali",
  description:
    "A yoga and healing retreat centre of Limasan houses on the Juwuk Manis rice fields, a few minutes' walk from central Ubud, Bali.",
  alternates: { canonical: "/" },
  icons: { icon: "/images/icon.png", apple: "/images/icon.png" },
  openGraph: {
    title: "As I Am Ubud Retreat Centre",
    description: "A yoga and healing retreat of Limasan houses on the Juwuk Manis rice fields, a few minutes' walk from central Ubud.",
    images: ["/images/gallery/DJI_0027.jpeg"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#83276b" };

// Structured data so Google can show the address, phone and map pin for the retreat
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "As I Am Ubud Retreat Centre",
  url: "https://asiamubudretreat.com",
  image: "https://asiamubudretreat.com/images/gallery/DJI_0027.jpeg",
  email: EMAIL,
  telephone: CONTACTS[0].phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS[0],
    addressLocality: "Ubud",
    addressRegion: "Bali",
    postalCode: "80571",
    addressCountry: "ID",
  },
  sameAs: [SOCIAL.instagram, SOCIAL.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={brygada.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </body>
    </html>
  );
}
