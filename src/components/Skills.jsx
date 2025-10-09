import React from "react";
import SectionHeader from "./SectionHeader";

const Skills = () => {
  const skills = [
    "Protocol & Diplomacy Training",
    "Executive Coaching & Leadership Development",
    "NGO Structuring & Governance",
    "Cross-Cultural Communication",
    "Curriculum Design & Facilitation",
    "Event & Stakeholder Management",
  ];

  return (
    <>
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
    </>
  );
};

export default Skills;
