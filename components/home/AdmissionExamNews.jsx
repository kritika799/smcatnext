import React from "react";

const AdmissionExamNews = () => {
  const newsItems = [
    {
      title: "JEE MAIN 2026",
      desc: "Session 2 Admit Cards Released",
      detail:
        "Check your allotted exam city, timings and download the admit card before the deadline.",
    },
    {
      title: "CAT 2026",
      desc: "IIM Mumbai Updates Admission Policy",
      detail:
        "Selection criteria revised with increased emphasis on academic diversity.",
    },
    {
      title: "DELHI UNIVERSITY",
      desc: "CSAS UG Registration Begins",
      detail:
        "Students can now register online for undergraduate admissions through CSAS Portal.",
    },
    {
      title: "NEET UG",
      desc: "Counselling Schedule Released",
      detail:
        "MCC has announced Round 1 counselling dates for MBBS and BDS admissions.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-20 px-6">

      <div className="mb-12">
        <p className="text-red-600 uppercase tracking-[3px] font-semibold">
          Latest Updates
        </p>

        <h2 className="text-4xl md:text-5xl font-black text-[#14213D] mt-2">
          Admission & Exam News
        </h2>
      </div>

      <div className="overflow-hidden relative">

        {/* Left Gradient */}
        <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10"></div>

        {/* Right Gradient */}
        <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10"></div>

        <div className="flex gap-5 w-max animate-marquee">

          {[...newsItems, ...newsItems].map((news, index) => (
            <div
              key={index}
              className="
                w-[310px]
                flex-shrink-0
                rounded-3xl
                border
                border-gray-200
                bg-white
                p-5
                shadow-sm
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <span className="inline-flex bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold">
                {news.title}
              </span>

              <h3 className="text-xl font-bold text-[#14213D] mt-4 leading-snug">
                {news.desc}
              </h3>

              <p className="text-gray-500 text-sm leading-6 mt-3">
                {news.detail}
              </p>

              <button className="mt-5 text-red-600 font-semibold hover:gap-3 flex items-center gap-2 transition-all">
                Read More ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default AdmissionExamNews;