import React from "react";

const GoldUnderline = ({ children }) => {
  return (
    <>
      <span className="relative inline-block">
        <span className="relative z-10">{children}</span>
        <span
          aria-hidden
          className="absolute left-0 bottom-0 h-[6px] w-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-amber-400/80 rounded"
        />
      </span>
    </>
  );
};

export default GoldUnderline;
