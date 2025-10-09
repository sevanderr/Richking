import SectionHeader from "./SectionHeader";

const Testimonials = () => {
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

  return (
    <>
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
                  <span className="font-medium text-[#0B1E34]">{t.author}</span>{" "}
                  · {t.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
