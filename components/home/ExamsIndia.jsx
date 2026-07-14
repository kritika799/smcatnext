// components/TopExamsIndia.js
import React, { useState } from 'react';

const ExamsIndia = ({ openReviewModal }) => {
  const exams = [
    { name: 'JEE Main', tag: 'ENGG', rating: '4.2', reviews: '3.4k', duration: '3 Hours', mocks: '12 Avail.', participants: '12.3 Lakh', progress: 90, color: 'blue' },
    { name: 'CUET UG', tag: 'COMMON', rating: '4.6', reviews: '5.1k', duration: '2.5 Hours', mocks: '9 Avail.', participants: '14.9 Lakh', progress: 96, color: 'blue' },
    { name: 'CAT', tag: 'MBA', rating: '3.9', reviews: '1.2k', duration: '2 Hours', mocks: 'Premium', participants: '3.2 Lakh', progress: 70, color: 'blue' },
    { name: 'NEET UG', tag: '#1 Medical', rating: '4.8', reviews: '8.9k', duration: '3 Hours', participants: '20.8L', color: 'dark', isDark: true },
  ];

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-300/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-8">
          <div>
            <h2 className="text-[30px] md:text-[34px] font-bold leading-tight" style={{ color: '#14213D' }}>
              Top Exams In India
            </h2>
            <p className="text-gray-500 mt-2 max-w-xl text-[15px]">
              Explore India's biggest entrance exams, latest schedules, participants, and admission updates.
            </p>
          </div>
          <a href="#" className="mt-5 lg:mt-0 flex items-center gap-1.5 text-blue-600 font-semibold text-sm hover:gap-3 transition-all">
            View All Exams
            <span className="text-lg">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¾Ãƒâ€šÃ‚Â¢</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {exams.map((exam, idx) => (
            <div key={idx} className={`group relative bg-white/80 backdrop-blur-xl rounded-[18px] p-4 border border-white shadow-lg hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(37,99,235,0.2)] duration-500 overflow-hidden flex flex-col ${exam.isDark ? 'bg-gradient-to-br from-[#14213D] to-[#1f4db6] text-white' : ''}`}>
              {!exam.isDark && (
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-600/5 to-cyan-500/10"></div>
              )}
              {!exam.isDark && (
                <div className="absolute top-0 left-0">
                  <div className="flex items-center gap-1.5 bg-blue-600 text-white text-[9px] font-bold pl-2.5 pr-3 py-1 rounded-br-lg shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    FREE MOCK TEST
                  </div>
                </div>
              )}
              {exam.isDark && (
                <div className="absolute top-0 left-0">
                  <div className="flex items-center gap-1.5 bg-cyan-400 text-[#14213D] text-[9px] font-extrabold pl-2.5 pr-3 py-1 rounded-br-lg shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14213D] animate-pulse"></span>
                    FREE MOCK TEST
                  </div>
                </div>
              )}
              {exam.isDark && (
                <span className="absolute top-5 right-5 bg-cyan-400 text-[#14213D] px-2.5 py-1 rounded-full text-[9px] font-bold">{exam.tag}</span>
              )}
              <div className={`relative flex justify-between items-start mt-5 ${!exam.isDark ? '' : ''}`}>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md group-hover:scale-105 group-hover:rotate-3 transition duration-500 ${exam.isDark ? 'bg-white/10 backdrop-blur' : ''}`}>
                  <span className="text-lg">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¡</span>
                </div>
                {!exam.isDark && (
                  <span className={`bg-blue-100 text-blue-700 text-[9px] font-bold px-2.5 py-1 rounded-full ${exam.isDark ? 'bg-cyan-400 text-[#14213D]' : ''}`}>{exam.tag}</span>
                )}
              </div>
              <h3 className={`relative mt-3 text-lg font-bold ${exam.isDark ? 'text-white' : 'text-[#14213D]'}`}>{exam.name}</h3>
              <p className={`relative ${exam.isDark ? 'text-white/80' : 'text-gray-500'} mt-1 text-[12px]`}>
                {exam.isDark ? "India's Largest Medical Entrance Exam" : `Closes in ${idx === 0 ? '15 Days' : 'Admissions Open'}`}
              </p>
              <button onClick={() => openReviewModal(exam.name)} className={`relative flex items-center gap-1 w-fit group/rating mt-1.5`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={`text-sm ${star <= Math.floor(parseFloat(exam.rating)) ? 'text-yellow-400' : 'text-gray-300'}`}>ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¹ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¦</span>
                ))}
                <span className={`text-[11px] font-bold ${exam.isDark ? 'text-white' : 'text-[#14213D]'} ml-0.5`}>{exam.rating}</span>
                <span className={`text-[10px] ${exam.isDark ? 'text-white/60' : 'text-gray-400'} group-hover/rating:text-blue-600 group-hover/rating:underline transition`}>({exam.reviews})</span>
              </button>

              <div className="relative mt-3 grid grid-cols-2 gap-1.5">
                <div className={`rounded-lg ${exam.isDark ? 'bg-white/10 border-white/20' : 'bg-gray-50 border-gray-100'} border px-2.5 py-1.5`}>
                  <p className={`text-[9px] ${exam.isDark ? 'text-white/60' : 'text-gray-400'} font-semibold uppercase tracking-wide`}>Duration</p>
                  <p className={`text-[11px] font-bold ${exam.isDark ? 'text-white' : 'text-[#14213D]'} mt-0.5`}>{exam.duration}</p>
                </div>
                <div className={`rounded-lg ${exam.isDark ? 'bg-white/10 border-white/20' : 'bg-gray-50 border-gray-100'} border px-2.5 py-1.5`}>
                  <p className={`text-[9px] ${exam.isDark ? 'text-white/60' : 'text-gray-400'} font-semibold uppercase tracking-wide`}>Mock Tests</p>
                  <p className={`text-[11px] font-bold ${exam.isDark ? 'text-white' : 'text-[#14213D]'} mt-0.5`}>{exam.mocks}</p>
                </div>
              </div>

              <div className="relative mt-3">
                <div className="flex justify-between text-[11px] mb-1">
                  <span className={exam.isDark ? 'text-white/70' : 'text-gray-500'}>Participants</span>
                  <span className={`font-bold ${exam.isDark ? 'text-white' : ''}`}>{exam.participants}</span>
                </div>
                <div className={`h-1.5 ${exam.isDark ? 'bg-white/20' : 'bg-gray-200'} rounded-full overflow-hidden`}>
                  <div className={`h-full rounded-full ${exam.isDark ? 'bg-cyan-400' : 'bg-gradient-to-r from-blue-600 to-cyan-400'}`} style={{ width: `${exam.progress || 0}%` }}></div>
                </div>
              </div>

              <div className={`relative mt-3 flex gap-1.5 ${exam.isDark ? '' : 'cta-row'}`}>
                {!exam.isDark && (
                  <button className="flex-1 overflow-hidden flex items-center justify-center gap-1 py-2 rounded-lg bg-blue-50 text-blue-700 font-bold text-[11px] border border-blue-200 hover:bg-blue-100 transition duration-300">
                    <span className="text-base">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â½ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¯</span>
                    Free Mock
                  </button>
                )}
                {exam.isDark && (
                  <button className="flex-1 overflow-hidden flex items-center justify-center gap-1 py-2 rounded-lg bg-cyan-400 text-[#14213D] font-bold text-[11px] hover:bg-cyan-300 transition duration-300">
                    <span className="text-base">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â½ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¯</span>
                    Free Mock
                  </button>
                )}
                {!exam.isDark && exam.mocks === 'Premium' && (
                  <div className="flex-1 flex items-center gap-1.5 py-2 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-500 text-[10.5px] font-semibold">
                    <span className="text-base">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚ÂÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¾Ãƒâ€šÃ‚Â¢</span>
                    Premium mocks
                  </div>
                )}
                <button onClick={() => openReviewModal(exam.name)} className="w-10 flex items-center justify-center rounded-lg bg-white text-blue-700 border border-blue-200 hover:bg-blue-50 transition">
                  <span className="text-base">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â­ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â</span>
                </button>
              </div>

              <div className="relative mt-3 flex justify-between items-center">
                <span className={exam.isDark ? 'text-white/60 text-[10px]' : 'text-gray-400 text-[10px]'}>Exam ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ April</span>
                <button className={`w-7 h-7 rounded-full ${exam.isDark ? 'bg-cyan-400 text-[#14213D]' : 'bg-blue-600 text-white'} flex items-center justify-center group-hover:rotate-45 duration-500`}>
                  <span className="text-sm">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¾Ãƒâ€šÃ‚Â¢</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExamsIndia;