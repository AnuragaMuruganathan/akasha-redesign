import About from "@/components/About";
import Approach from "@/components/Approach";
import Contact from "@/components/Contact";
import Courses from "@/components/Courses";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";
import ScrollFx from "@/components/ScrollFx";
import Teachers from "@/components/Teachers";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Courses />
        <Approach />
        <Teachers />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ScrollFx />
    </>
  );
}
