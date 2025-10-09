import React from "react";
import ParallaxHero from "../components/ParallaxHero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Impact from "../components/Impact";
import VideoIntro from "../components/VideoIntro";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <>
      <main className="font-sans antialiased [--tw-ring-color:rgba(212,175,55,0.35)]">
        {/* Top nav */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1E34]/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 text-sm text-white/90">
            <a href="#" className="font-serif text-lg font-semibold text-white">
              E.O. <span className="text-[#D4AF37]">Richking</span>
            </a>
            <nav className="hidden gap-6 md:flex">
              {[
                ["About", "#about"],
                ["Expertise", "#skills"],
                ["Projects", "#projects"],
                ["Impact", "#impact"],
                ["Testimonials", "#testimonials"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a key={label} href={href} className="hover:text-white">
                  {label}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              className="rounded-full bg-[#D4AF37] px-4 py-2 font-medium text-[#0B1E34] shadow hover:brightness-95"
            >
              Book
            </a>
          </div>
        </header>

        <ParallaxHero />
        <About />
        <Skills />
        <Projects />
        <Impact />
        <VideoIntro />
        <Testimonials />
        <Contact />

        <footer className="bg-[#0B1E34] py-8 text-center text-sm text-white/80">
          <div className="mx-auto max-w-6xl px-6">
            <p>
              © {new Date().getFullYear()} Eyitayo Obanewo‑Richking • Crafted by
              IamBrand‑Worthy — Be Seen. Be Valued. Be Brand‑Worthy.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
};

export default Home;
