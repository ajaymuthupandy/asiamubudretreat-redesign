import Centre from "@/components/Centre";
import Contact from "@/components/Contact";
import Facilities from "@/components/Facilities";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Treatments from "@/components/Treatments";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Centre />
        <Facilities />
        <Treatments />
        <Gallery />
        <Location />
        {/* Contact and the footer together make up the final screen */}
        <div className="flex flex-col lg:min-h-[var(--screen)]">
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
