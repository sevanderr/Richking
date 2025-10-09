import React from "react";

const CaseStudyCard = ({ p, index }) => {
  return (
    <>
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
    </>
  );
};

export default CaseStudyCard;
