import React from "react";
import SectionHeader from "./SectionHeader";
import CaseStudyCard from "./CaseStudyCard";

const Projects = () => {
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
      execution:
        "700+ coached since 2022; scaled to broader community programs.",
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

  return (
    <>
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
    </>
  );
};

export default Projects;
