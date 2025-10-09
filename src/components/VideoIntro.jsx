import React from "react";
import SectionHeader from "./SectionHeader";

const VideoIntro = () => {
  return (
    <>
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
                to restore excellence, etiquette, and empathy to leadership
                across Africa and beyond.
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
    </>
  );
};

export default VideoIntro;
