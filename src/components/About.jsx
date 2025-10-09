import React from "react";
import SectionHeader from "./SectionHeader";
import about_section_image from "../assets/about_section_image.jpg";

const About = () => {
  return (
    <>
      <section id="about" className="relative bg-[#FAFAF8] py-20">
        <div className="absolute inset-x-0 -top-10 h-10 bg-gradient-to-b from-[#0B1E34] to-transparent" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
          <div>
            {/* <SectionHeader
              kicker="About"
              title="Leadership is Presence, Not Position"
              subtitle="For over two decades, Eyitayo has trained executives, governments and nonprofits in the art of influence, integrity and interpersonal mastery. His work blends African excellence, faith values and international protocol to help people lead with clarity, class and conscience."
            /> */}
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-2xl font-medium text-[#D4AF37]">About</h3>
                <h2 className="text-6xl font-bold text-gray-800 mt-2">
                  A Life Devoted to{" "}
                  <span className="text-[#D4AF37]">Excellence</span>
                </h2>
              </div>
              <p className="text-xl text-gray-900">
                For over two decades, I have dedicated my life to a singular
                mission:{" "}
                <b>
                  empowering leaders and institutions to embody confidence,
                  clarity, and credibility
                </b>{" "}
                in every interaction
              </p>
              <p className="text-xl text-gray-900">
                As a <b>Christian faith thought leader,</b> I believe that true
                leadership transcends titles and positions. It is reflected in
                how we carry ourselves, how we honor others, and how we navigate
                the intricate dance of human relationship with grace and wisdom.
              </p>
            </div>
            {/* <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              {["Integrity", "Faith", "Transformation", "Excellence"].map(
                (v) => (
                  <div
                    key={v}
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 shadow-sm"
                  >
                    {v}
                  </div>
                )
              )}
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
            </div> */}
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
              <img
                alt="E.O. Richking Portrait"
                className="h-full w-full object-cover"
                src={about_section_image}
                // src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1500&auto=format&fit=crop"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-[#0B1E34] px-5 py-4 text-sm text-white shadow-xl md:block">
              <div className="font-semibold text-[#D4AF37]">
                Signature Values
              </div>
              <div>Integrity • Faith • Excellence • Transformation</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
