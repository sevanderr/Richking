import React from "react";
import GoldUnderline from "./GoldUnderline";

const SectionHeader = ({ kicker, title, subtitle }) => {
  return (
    <>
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
    </>
  );
};

export default SectionHeader;
