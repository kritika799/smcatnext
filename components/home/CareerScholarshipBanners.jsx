// components/CareerScholarshipBanners.js
import React from 'react';

const CareerScholarshipBanners = () => {
  return (
    <section className="py-16 max-w-7xl mx-auto px-6 transition-all duration-700 ease-out">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative h-64 rounded-3xl overflow-hidden bg-gradient-to-br from-red-600 to-red-700 p-6 flex flex-col justify-center">
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4">
            <span className="text-[300px]">ÃƒÆ’Ã‚Â°Ãƒâ€¦Ã‚Â¸ÃƒÂ¢Ã¢â€šÂ¬Ã‹Å“Ãƒâ€šÃ‚Â¤</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Free Career Counselling</h3>
          <p className="text-base text-white/80 mb-4 max-w-xs">Talk to our experts and map your academic journey today.</p>
          <button className="w-fit bg-white text-red-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">Book Slot</button>
        </div>
        
        <div className="relative h-64 rounded-3xl overflow-hidden bg-gradient-to-br from-blue-800 to-blue-600 p-6 flex flex-col justify-center">
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4">
            <span className="text-[300px]">ÃƒÆ’Ã‚Â°Ãƒâ€¦Ã‚Â¸ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢Ãƒâ€šÃ‚Â°</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Free Mock Test</h3>
          <p className="text-base text-white/80 mb-4 max-w-xs">Take a free mock test and assess your preparation level.</p>
          <button className="w-fit bg-white text-blue-800 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">Apply Now</button>
        </div>
      </div>
    </section>
  );
};

export default CareerScholarshipBanners;