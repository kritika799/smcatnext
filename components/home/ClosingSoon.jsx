// components ClosingSoon.js
import React from 'react';

const ClosingSoon = () => {
  const applications = [
    {
      title: 'SRM University ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â Final call, 2 days left',
      subtitle: 'B.Tech Admissions ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· Chennai',
      deadline: '8 Jul',
      image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&q=80',
      daysLeft: '2 Days Left',
      color: '#D4536B'
    },
    {
      title: 'VIT Vellore ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â Applications close in 5 days',
      subtitle: 'VITEEE ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· Vellore',
      deadline: '11 Jul',
      image: 'https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600&q=80',
      daysLeft: '5 Days Left',
      color: '#3E7BFA'
    },
    {
      title: 'Manipal MAHE ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â Limited seats remain',
      subtitle: 'MET ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· India',
      deadline: '15 Jul',
      image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&q=80',
      daysLeft: 'Closing Fast',
      color: '#9C7FE0'
    },
    {
      title: 'LPU Jalandhar ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â 7 days to apply',
      subtitle: 'LPUNEST ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· Punjab',
      deadline: '18 Jul',
      image: 'https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600&q=80',
      daysLeft: '7 Days Left',
      color: '#1D8079'
    }
  ];

  return (
    <main className="py-20 px-6">
      <div className="max-w-[1300px] mx-auto mb-12">
        <p className="text-[12px] font-bold uppercase tracking-[3px] mb-3" style={{ color: '#3E7BFA' }}>
          Admissions Cycle ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· 2026
        </p>
        <h1 className="font-display text-[36px] md:text-[42px] font-semibold leading-tight" style={{ color: '#14213D' }}>
          Top Applications closing soon
        </h1>
      </div>
      
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {applications.map((app, index) => (
          <div key={index} className="card p-3 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition">
            <div className="img-wrap relative">
              <img src={app.image} alt={app.title} className="w-full aspect-[4/3] object-cover rounded-lg" />
              <span className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-bold shadow-lg" style={{ background: 'linear-gradient(135deg,#EF4B68,#C1223F)' }}>
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                Deadline: {app.deadline}
              </span>
            </div>
            <div className="px-2 pt-4 pb-3">
              <p className="text-xs font-medium mb-2" style={{ color: app.color }}>{app.subtitle}</p>
              <h3 className="font-display text-[19px] leading-snug font-semibold" style={{ color: '#14213D' }}>
                {app.title}
              </h3>
              <div className="flex items-center gap-2 mt-4 mb-4">
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style={{ background: app.color }}>A</span>
                <span className="text-xs text-gray-500">By Admissions Office ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· {app.daysLeft}</span>
              </div>
              <button className="w-full py-2.5 rounded-lg text-white font-bold text-sm" style={{ background: '#D4536B' }}>
                Apply now
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default ClosingSoon;