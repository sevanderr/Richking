import React, { useEffect, useRef } from "react";

/**
 * E.O. Richking — Premium Personal Portfolio (React + Tailwind)
 * Built with IamBrand-Worthy’s 3Cs: Confidence, Clarity, Credibility
 *
 * Notes:
 * - TailwindCSS required
 * - Drop this component into any Next.js/React app and set as the home page
 * - Replace placeholder images/video URLs as needed
 */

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

const skills = [
  "Protocol & Diplomacy Training",
  "Executive Coaching & Leadership Development",
  "NGO Structuring & Governance",
  "Cross-Cultural Communication",
  "Curriculum Design & Facilitation",
  "Event & Stakeholder Management",
];

const projects = [
  {
    title: "The Protocol Academy Initiative",
    objective:
      "Build a structured, pan-African leadership academy for corporate etiquette.",
    strategy:
      "Designed a curriculum merging international standards with African cultural nuance.",
    execution:
      "Partnered with government and private institutions; delivered 30+ training sessions.",
    tools: "LMS, Canva, Microsoft Teams, SOP Templates",
    results:
      "Reached 1,000+ participants, 85% satisfaction; Lagos State policy advisory invite.",
    media:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "NGO Structural Reformation",
    objective: "Redesign nonprofit operations for transparency & efficiency.",
    strategy:
      "Leadership diagnostics; new governance & donor-reporting frameworks.",
    execution:
      "Built SOPs, M&E dashboards; board support and compliance coaching.",
    tools: "Excel, M&E software, Trello",
    results:
      "Reduced compliance lag by 60%; improved donor renewals and trust.",
    media:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Youth Empowerment Commons",
    objective:
      "Mentor & train young professionals on purpose, etiquette, and leadership.",
    strategy: "Quarterly bootcamps with churches, youth NGOs, and sponsors.",
    execution: "700+ coached since 2022; scaled to broader community programs.",
    tools: "Slides, Live Workshops, Mentorship Playbooks",
    results: "2,000+ youth trained; success stories covered in local media.",
    media:
      "https://images.unsplash.com/photo-1523246191871-5b8c9c5f1b56?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Executive Protocol for Religious Leaders",
    objective:
      "Standardize event etiquette for clergy delegations across West Africa.",
    strategy: "Customized global protocol training using PSOW guidelines.",
    execution:
      "10+ executive sessions; practical simulations and role-play drills.",
    tools: "Protocol checklists, Briefing Docs, Role-play kits",
    results:
      "100% participants rated training “transformative and applicable.”",
    media:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop",
  },
];

const testimonials = [
  {
    quote:
      "Eyitayo’s sessions redefine what leadership presence truly means. Every word carries grace and power.",
    author: "Mrs. Adaobi I.",
    role: "Executive Director, Access Foundation",
  },
  {
    quote:
      "His programs instill confidence and consciousness — blending etiquette with African values beautifully.",
    author: "Amb. Charles T.",
    role: "Public Policy Advisor",
  },
];

function GoldUnderline({ children }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="absolute left-0 bottom-0 h-[6px] w-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-amber-400/80 rounded"
      />
    </span>
  );
}

function ParallaxHero() {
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
          Eyitayo <GoldUnderline>Obanewo‑Richking</GoldUnderline>
        </h1>
        <p className="mt-4 max-w-3xl text-base md:text-lg text-gray-200">
          Protocol & Etiquette Strategist · NGO Development Consultant ·
          Empowerment Executive
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#intro-video"
            className="rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-[#0B1E34] shadow-lg transition hover:brightness-95"
          >
            Watch Intro Video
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
              <div className="text-xs md:text-sm text-gray-300">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ kicker, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {kicker && (
        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#C1C7C9]">
          {kicker}
        </p>
      )}
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B1E34]">
        <GoldUnderline>{title}</GoldUnderline>
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">{subtitle}</p>
      )}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="relative bg-[#FAFAF8] py-20">
      <div className="absolute inset-x-0 -top-10 h-10 bg-gradient-to-b from-[#0B1E34] to-transparent" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        <div>
          <SectionHeader
            kicker="About"
            title="Leadership is Presence, Not Position"
            subtitle="For over two decades, Eyitayo has trained executives, governments and nonprofits in the art of influence, integrity and interpersonal mastery. His work blends African excellence, faith values and international protocol to help people lead with clarity, class and conscience."
          />
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            {["Integrity", "Faith", "Transformation", "Excellence"].map((v) => (
              <div
                key={v}
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 shadow-sm"
              >
                {v}
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://www.eorichking.com"
              className="rounded-full border border-[#0B1E34] px-5 py-2 text-[#0B1E34] hover:bg-[#0B1E34] hover:text-white"
            >
              Visit Website
            </a>
            <a
              href="mailto:richkinginspires@gmail.com"
              className="rounded-full border border-[#D4AF37] px-5 py-2 text-[#0B1E34] hover:bg-[#D4AF37] hover:text-[#0B1E34]"
            >
              Email
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
            <img
              alt="E.O. Richking Portrait"
              className="h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1500&auto=format&fit=crop"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-[#0B1E34] px-5 py-4 text-sm text-white shadow-xl md:block">
            <div className="font-semibold text-[#D4AF37]">Signature Values</div>
            <div>Confidence • Clarity • Credibility</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Expertise" title="Core Strengths" />
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div
              key={s}
              className="group rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-5 shadow-sm transition hover:shadow-lg"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 inline-block h-3 w-3 rounded-full bg-[#D4AF37] group-hover:scale-110" />
                <div className="text-[#0B1E34]">{s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyCard({ p, index }) {
  return (
    <article className="group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl md:grid-cols-2">
      <div className="relative">
        <img
          src={p.media}
          alt={p.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition group-hover:opacity-100" />
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <h3 className="font-serif text-2xl font-semibold text-[#0B1E34]">
          {p.title}
        </h3>
        <dl className="mt-4 space-y-3 text-sm text-gray-700">
          <div>
            <dt className="font-semibold text-[#0B1E34]">Objective</dt>
            <dd>{p.objective}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#0B1E34]">Strategy</dt>
            <dd>{p.strategy}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#0B1E34]">Execution</dt>
            <dd>{p.execution}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#0B1E34]">Tools Used</dt>
            <dd>{p.tools}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#0B1E34]">Results</dt>
            <dd>{p.results}</dd>
          </div>
        </dl>
      </div>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#0B1E34]/80 px-3 py-1 text-xs font-semibold text-white">
        Case {index + 1}
      </span>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-[#FAFAF8] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          kicker="Portfolio"
          title="Selected Case Studies"
          subtitle="A snapshot of strategy, execution, and measurable transformation."
        />
        <div className="mt-10 grid grid-cols-1 gap-8">
          {projects.map((p, i) => (
            <CaseStudyCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section id="impact" className="bg-[#0B1E34] py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-gray-300">
            Impact
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white">
            <GoldUnderline>Achievements & Recognitions</GoldUnderline>
          </h2>
          <p className="mt-3 text-gray-200">
            Certified International Protocol Manager (Protocol School of
            Washington) · Fellow, IMC-Nigeria · Founder, Vonne Wellington School
            of Protocol & Etiquette
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {statItems.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white/5 px-5 py-6 text-center backdrop-blur"
            >
              <div className="text-3xl font-bold text-white">{s.value}</div>
              <div className="mt-1 text-sm text-gray-200">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoIntro() {
  return (
    <section id="intro-video" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        <div>
          <SectionHeader
            kicker="Introduction"
            title="Lead with Presence, Live with Purpose"
            subtitle="“Leadership, to me, is a sacred trust — the ability to elevate others through clarity, confidence, and character.”"
          />
          <div className="mt-5 text-sm text-gray-700 leading-relaxed">
            <p>
              Through the Wellington School of Protocol, my mission is simple:
              to restore excellence, etiquette, and empathy to leadership across
              Africa and beyond.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <a
                href="https://vowsope.com/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#0B1E34] px-4 py-2 text-[#0B1E34] hover:bg-[#0B1E34] hover:text-white"
              >
                Wellington School
              </a>
              <a
                href="https://www.linkedin.com/in/e-o-richking-3972a2360"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#D4AF37] px-4 py-2 text-[#0B1E34] hover:bg-[#D4AF37] hover:text-[#0B1E34]"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/eorichking"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-gray-300 px-4 py-2 text-[#0B1E34] hover:bg-gray-100"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-video overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
            {/* Replace src with hosted intro video link */}
            <video
              src=""
              poster="https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=1600&auto=format&fit=crop"
              controls
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Tip: record 60–90s intro; speak to Unique Value Proposition &
            transformation outcomes.
          </p>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#FAFAF8] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          kicker="Testimonials"
          title="Voices of Confidence"
          subtitle="Warmth and credibility from those who have experienced the transformation."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <blockquote className="text-gray-800">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-gray-600">
                <span className="font-medium text-[#0B1E34]">{t.author}</span> ·{" "}
                {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#1C5242] py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold">
            <GoldUnderline>Let’s Build Excellence Together</GoldUnderline>
          </h2>
          <p className="mt-3 text-white/85">
            Invite Eyitayo to speak, train your executives, or re-engineer your
            nonprofit for impact.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:richkinginspires@gmail.com"
              className="rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-[#0B1E34] shadow-lg transition hover:brightness-95"
            >
              Email
            </a>
            <a
              href="tel:+2348128888800"
              className="rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#1C5242]"
            >
              Call: +234 812 888 8800
            </a>
            <a
              href="/Eyitayo_Obanewo-Richking_CV.pdf"
              className="rounded-full border border-[#D4AF37] px-6 py-3 font-semibold text-white transition hover:bg-[#D4AF37] hover:text-[#0B1E34]"
            >
              Download Resume
            </a>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4 text-sm">
            <a
              href="https://www.eorichking.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              eorichking.com
            </a>
            <span aria-hidden>·</span>
            <a
              href="https://vowsope.com/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              vowsope.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function EORichkingPortfolio() {
  return (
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
  );
}
