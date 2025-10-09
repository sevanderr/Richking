import React from "react";
import GoldUnderline from "./GoldUnderline";

const Contact = () => {
  return (
    <>
      <section id="contact" className="bg-[#1C5242] py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold">
              <GoldUnderline>Let’s Build Excellence Together</GoldUnderline>
            </h2>
            <p className="mt-3 text-white/85">
              Invite Eyitayo to speak, train your executives, or re-engineer
              your nonprofit for impact.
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
    </>
  );
};

export default Contact;
