// components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#27374D] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-8 border-b border-white/10 pb-8">
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Top Universities</h4>
            <nav className="flex flex-col gap-3">
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Engineering Colleges</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Management Institutes</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Medical Colleges</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Law Universities</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Design Colleges</a>
            </nav>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Top Exams</h4>
            <nav className="flex flex-col gap-3">
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">JEE Main 2026</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">GATE 2026</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">CAT 2026</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">NEET UG 2026</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">CLAT 2026</a>
            </nav>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Resources</h4>
            <nav className="flex flex-col gap-3">
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">College Predictor</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Rank Predictor</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Scholarship Search</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Education Loan</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Admission Alerts</a>
            </nav>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-bold mb-2 text-white">Company</h4>
            <nav className="flex flex-col gap-3 mb-4">
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">About Us</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Contact Us</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">FAQs</a>
              <a className="text-base text-white hover:text-white hover:translate-x-1 transition-all" href="#">Terms of Service</a>
            </nav>
            <a className="bg-blue-600 text-white text-center py-3 px-4 rounded-xl font-semibold hover:bg-blue-700 transition-all group" href="#">
              Write a Review
              <span className="inline-block ml-2 text-sm group-hover:translate-x-1 transition-transform">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚ÂÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¯ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â</span>
            </a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="max-w-md text-center md:text-left">
            <a className="text-2xl font-black text-white inline-block mb-2" href="#">SuggestMYcollege</a>
            <p className="text-xs text-white/50 leading-relaxed uppercase tracking-widest mb-2">Precision-Driven Academic Insights</p>
            <div className="flex justify-center md:justify-start gap-4">
              <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all text-white/70 hover:text-white" href="#">
                <span className="text-base">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â</span>
              </a>
              <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all text-white/70 hover:text-white" href="#">
                <span className="text-base">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â±</span>
              </a>
              <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all text-white/70 hover:text-white" href="#">
                <span className="text-base">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã¢â‚¬Å“ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â°ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¯ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¸ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â</span>
              </a>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs text-white/40 mb-2">ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â© 2026 SuggestMYcollege Intelligence Platform. All Rights Reserved.</p>
            <div className="flex justify-center md:justify-end gap-4 text-xs text-white/40">
              <a className="hover:text-white" href="#">Privacy Policy</a>
              <a className="hover:text-white" href="#">Sitemap</a>
              <a className="hover:text-white" href="#">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;