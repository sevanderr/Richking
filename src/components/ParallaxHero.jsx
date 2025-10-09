import React, { useEffect, useRef } from "react";
import GoldUnderline from "./GoldUnderline";

function ParallaxHero() {
  const palette = {
    navy: "#0B1E34",
    gold: "#D4AF37",
    ivory: "#FAFAF8",
    sage: "#C1C7C9",
    emerald: "#1C5242",
  };

  const statItems = [
    { label: "Years of Impact", value: "20+" },
    { label: "Youth Empowered", value: "2,500+" },
    { label: "Executive Sessions", value: "30+" },
    { label: "NGOs Re-engineered", value: "3+" },
  ];

  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.setProperty("--offset", `${Math.min(y * 0.25, 120)}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <section
        ref={ref}
        className="relative h-[88vh] overflow-hidden bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1960&auto=format&fit=crop')] bg-cover bg-center text-[color:var(--ivory)]"
        style={{
          // expose palette to CSS via inline var for clarity
          // @ts-ignore
          "--ivory": palette.ivory,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(11,30,52,0.4),rgba(11,30,52,0.9))]" />
        <div
          className="absolute inset-0"
          style={{ transform: "translateY(var(--offset))" }}
        >
          <div className="absolute -inset-40 bg-gradient-to-b from-transparent to-[#0B1E34]" />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center">
          <p className="mb-2 text-sm tracking-[0.35em] text-gray-200/80 uppercase">
            Protocol • Leadership • Transformation
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight text-white">
            World Class Protocol & Etiquette for Leaders and Institutions
          </h1>
          <p className="mt-4 max-w-3xl text-base md:text-lg text-gray-200">
            Protocol & Etiquette Strategist · NGO Development Consultant ·
            Empowerment Executive
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href=""
              className="rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-[#0B1E34] shadow-lg transition hover:brightness-95"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[#D4AF37] px-6 py-3 font-semibold text-white/90 transition hover:bg-[#D4AF37] hover:text-[#0B1E34]"
            >
              Book Consultation
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            {statItems.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-white/5 px-4 py-5 backdrop-blur"
              >
                <div className="text-2xl md:text-3xl font-bold text-white">
                  {s.value}
                </div>
                <div className="text-xs md:text-sm text-gray-300">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default ParallaxHero;
