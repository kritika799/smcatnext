// components/MobileAppSection.js
import React from 'react';

const AppSection = () => {
  return (
    <section className="relative py-16 max-w-7xl mx-auto px-6 transition-all duration-700 ease-out overflow-hidden">
      <div className="relative bg-gray-50/40 rounded-[40px] p-8 flex flex-col lg:flex-row items-center gap-8 overflow-hidden">
        <div className="flex-1 relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <span className="text-sm">ÃƒÆ’Ã‚Â°Ãƒâ€¦Ã‚Â¸ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒâ€šÃ‚Â±</span>
            MOBILE EXPERIENCE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight text-gray-900">
            Your career in
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"> your pocket</span>
          </h2>
          <p className="text-base text-gray-600 mb-4 max-w-md">
            Get instant admission alerts, personalized college recommendations, and expert counselling on-the-go with our award-winning mobile app.
          </p>
          <div className="flex items-center gap-2 mb-6">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={`text-sm ${star <= 4 ? 'text-yellow-400' : 'text-gray-300'}`}>ÃƒÆ’Ã‚Â¢Ãƒâ€¹Ã…â€œÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦</span>
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-900">4.8</span>
            <span className="text-xs text-gray-400">ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· 50,000+ downloads</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-gray-200 shadow-sm">
              <div className="relative w-24 h-24 shrink-0">
                <div className="absolute inset-0 border-2 border-blue-500/35 rounded-xl animate-pulse"></div>
                <div className="absolute inset-0 border-2 border-blue-500/35 rounded-xl animate-pulse delay-100"></div>
                <div className="relative w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-blue-500/20">
                  <span className="text-5xl text-blue-600">ÃƒÆ’Ã‚Â°Ãƒâ€¦Ã‚Â¸ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒâ€šÃ‚Â±</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-1">Scan to Download</p>
                <p className="text-xs text-gray-400">Available for iOS & Android</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="bg-gray-900 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:shadow-lg transition hover:transform hover:-translate-y-1">
                <span className="text-base">ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“Ãƒâ€šÃ‚Â¶</span>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold leading-none opacity-80">Get it on</p>
                  <p className="text-sm font-bold leading-none mt-1">Google Play</p>
                </div>
              </button>
              <button className="bg-gray-900 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:shadow-lg transition hover:transform hover:-translate-y-1">
                <span className="text-base">ÃƒÆ’Ã‚Â°Ãƒâ€¦Ã‚Â¸ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒâ€šÃ‚Â±</span>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold leading-none opacity-80">Download on the</p>
                  <p className="text-sm font-bold leading-none mt-1">App Store</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 relative flex justify-center items-center min-h-[420px]">
          <div className="relative">
            <div className="relative w-64 h-[500px] bg-gray-900 rounded-[40px] border-8 border-gray-900 overflow-hidden shadow-2xl">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-gray-900 rounded-full z-20"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-400 bg-cover bg-center"></div>
            </div>
            <div className="absolute -left-14 top-16 bg-white rounded-2xl shadow-xl px-3.5 py-2.5 flex items-center gap-2 w-48 border border-gray-200 animate-bounce-slow">
              <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                <span className="text-lg text-blue-600">ÃƒÆ’Ã‚Â°Ãƒâ€¦Ã‚Â¸Ãƒâ€šÃ‚ÂÃƒâ€šÃ‚Â«</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-900 leading-tight">New Match Found</p>
                <p className="text-[10px] text-gray-500 leading-tight">IIT Bombay ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· 92% fit</p>
              </div>
            </div>
            <div className="absolute -right-12 bottom-20 bg-white rounded-2xl shadow-xl px-3.5 py-2.5 flex items-center gap-2 w-44 border border-gray-200 animate-bounce-slow delay-100">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <span className="text-lg text-emerald-600">ÃƒÆ’Ã‚Â°Ãƒâ€¦Ã‚Â¸ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢Ãƒâ€šÃ‚Â°</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-900 leading-tight">Scholarship Alert</p>
                <p className="text-[10px] text-gray-500 leading-tight">ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¹50,000 available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;