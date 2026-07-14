// components/TopCollegesIndia2026.js
import React from 'react';

const TopCollegesIndia = () => {
  const colleges = [
    { rank: 1, name: 'IIT Delhi - Indian Institute of Technology [IITD]', location: 'New Delhi, Delhi NCR', nirf: '#3', cutoff: 'JEE-Advanced 2026: 390', deadline: '14 Mar - 03 Apr', status: 'CRITICAL', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹11,74,150' },
    { rank: 2, name: 'IIMA - Indian Institute of Management', location: 'Ahmedabad, Gujarat', nirf: '#2', cutoff: 'CAT 2025: 99.5 Percentile', deadline: '07 July - 08 Sept', status: 'Upcoming', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹27,50,000' },
    { rank: 3, name: 'AIIMS New Delhi - Medical Sciences', location: 'New Delhi, Delhi NCR', nirf: '#1 Medical', cutoff: 'INI-CET 2026: 2412', deadline: '25 Mar - 10 May', status: 'Open', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹39,095' },
    { rank: 4, name: 'NLSIU - National Law School', location: 'Bangalore, Karnataka', nirf: '#1 Law', cutoff: 'CLAT 2026: 120', deadline: '15 Nov - 23 Mar', status: 'Ending Soon', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹15,56,800' },
    { rank: 5, name: 'IIT Kanpur - Indian Institute of Technology', location: 'Kanpur, Uttar Pradesh', nirf: '#4', cutoff: 'JEE-Advanced 2026: 415', deadline: '14 Mar - 03 Apr', status: 'Upcoming', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹10,85,000' },
    { rank: 6, name: 'IIM Bangalore - Indian Institute of Management', location: 'Bangalore, Karnataka', nirf: '#3', cutoff: 'CAT 2025: 99.2 Percentile', deadline: '07 July - 08 Sept', status: 'Upcoming', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹24,50,000' },
    { rank: 7, name: 'IIT Madras - Indian Institute of Technology', location: 'Chennai, Tamil Nadu', nirf: '#1 Overall', cutoff: 'JEE-Advanced 2026: 150', deadline: '14 Mar - 03 Apr', status: 'Upcoming', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹9,50,000' },
    { rank: 8, name: 'BITS Pilani - Birla Institute of Technology', location: 'Pilani, Rajasthan', nirf: '#25', cutoff: 'BITSAT 2026: 320', deadline: '20 May - 15 June', status: 'Upcoming', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹18,40,000' },
    { rank: 9, name: 'XLRI - Xavier School of Management', location: 'Jamshedpur, Jharkhand', nirf: '#9 Management', cutoff: 'XAT 2026: 96.0 Percentile', deadline: '05 Jan - 15 Feb', status: 'Upcoming', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹25,80,000' },
    { rank: 10, name: 'CMC Vellore - Christian Medical College', location: 'Vellore, Tamil Nadu', nirf: '#3 Medical', cutoff: 'NEET 2026: 680', deadline: '05 May - 20 June', status: 'Upcoming', fees: 'ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¹1,65,000' },
  ];

  const getStatusColor = (status) => {
    if (status === 'CRITICAL' || status === 'Ending Soon') return 'bg-red-100 text-red-700';
    if (status === 'Open') return 'bg-green-100 text-green-700';
    return 'bg-gray-100 text-gray-600';
  };

  return (
    <section className="py-16 px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="font-display text-[36px] md:text-[42px] font-semibold leading-tight" style={{ color: '#14213D' }}>
            Top 10 Colleges in India 2026
          </h1>
        </div>

        <div className="flex items-center justify-center gap-3 mb-6 overflow-x-auto no-scrollbar">
          {['BE/B.Tech', 'MBA/PGDM', 'MBBS', 'ME/M.Tech', 'BA', 'B.Com', 'Law', 'MCA'].map((label) => (
            <button key={label} className="whitespace-nowrap px-6 py-3.5 bg-white border border-gray-200 text-black rounded-full text-sm font-semibold shadow-sm hover:border-red-500 hover:text-red-600 transition">
              {label}
            </button>
          ))}
        </div>

        <div className="bg-white border border-gray-300 rounded-xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-12 bg-gray-50 px-6 py-4 border-b border-gray-300 font-semibold text-xs text-gray-500 uppercase tracking-wider">
            <div className="col-span-1 text-center">Rank</div>
            <div className="col-span-4">College & Location</div>
            <div className="col-span-2">NIRF Ranking</div>
            <div className="col-span-2">Entrance Cutoff</div>
            <div className="col-span-2">Key Deadlines</div>
            <div className="col-span-1 text-right">Total Fees</div>
          </div>

          {colleges.map((college) => (
            <div key={college.rank} className="grid grid-cols-12 px-6 py-5 items-center hover:bg-gray-50 transition-colors group border-b border-gray-100 last:border-0">
              <div className="col-span-1 flex justify-center">
                <span className="font-display text-4xl font-bold text-red-200 group-hover:text-red-500 transition-colors">#{college.rank}</span>
              </div>
              <div className="col-span-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center p-2 border border-gray-300 shrink-0">
                  <img alt="College Logo" className="object-contain w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCykMY1Ja_nXN-B4N-B-g1wca0iEM9yuzZqqrTCsjsfeb9erDm1r3Yt0XfaVEEqSeoIvF2ZyRbBorwYwpxvPoBEwm9LmnXXKHLR1IbXBkoBjig2v1zG2cwrphaQMVJ4l8KrbcXbdj7evWVVlt0rfSKBDB6rW7X2PK2ueVpPPsVGfaGJ3-P7jcGJ_J0FWyv-r7yC6A7duY1M9LSAhyNkwMCsX2YVYxVbBOjf8Kgjt5Iike2k-vs7HjzMng" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-red-600 mb-1">{college.name}</h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <span className="text-base">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â</span> {college.location}
                  </p>
                </div>
              </div>
              <div className="col-span-2">
                <div className="flex items-center gap-2">
                  <div className="bg-red-600 px-2 py-1 rounded text-[10px] text-white font-bold">NIRF</div>
                  <p className="font-mono font-bold">{college.nirf}</p>
                </div>
              </div>
              <div className="col-span-2">
                <p className="text-sm font-bold text-gray-900">{college.cutoff}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm">{college.deadline}</p>
                <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getStatusColor(college.status)}`}>
                  {college.status}
                </span>
              </div>
              <div className="col-span-1 text-right">
                <p className="font-bold text-red-600">{college.fees}</p>
                <p className="text-[10px] text-gray-400">First Year</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center gap-6">
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-xl bg-red-600 text-white font-semibold shadow-lg hover:brightness-110 transition-all">
              Show more
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopCollegesIndia;