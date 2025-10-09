import React from "react";
import GoldUnderline from "./GoldUnderline";

const Impact = () => {
  const statItems = [
    { label: "Years of Impact", value: "20+" },
    { label: "Youth Empowered", value: "2,500+" },
    { label: "Executive Sessions", value: "30+" },
    { label: "NGOs Re-engineered", value: "3+" },
  ];

  return (
    <>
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
              Washington) · Fellow, IMC-Nigeria · Founder, Vonne Wellington
              School of Protocol & Etiquette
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
    </>
  );
};

export default Impact;
