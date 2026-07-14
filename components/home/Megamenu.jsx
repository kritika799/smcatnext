// components/MegaMenu.js
import React, { useState } from 'react';

const MegaMenu = ({ 
  openCategory, 
  setOpenCategory, 
  sidebarKey, 
  setSidebarKey, 
  searchQuery, 
  setSearchQuery,
  isPanelOpen,
  setIsPanelOpen 
}) => {
  // Category data
  const NATIONAL = new Set(['JEE Main Exam', 'JEE Advanced Exam', 'GATE', 'BITSAT Exam', 'NATA', 'NEET UG', 'NEET PG', 'AIIMS INI-CET', 'JIPMER Exam', 'FMGE', 'NEET SS', 'CLAT', 'AILET', 'LSAT India', 'CAT', 'XAT', 'SNAP', 'NMAT', 'CMAT', 'ATMA', 'IIFT Exam', 'CUET UG', 'CUET PG', 'NID DAT', 'UCEED', 'CEED', 'UPSC Civil Services', 'SSC CGL', 'Banking (IBPS PO)', 'Railways RRB NTPC', 'Defence (NDA/CDS)', 'NTSE', 'National Olympiads (NSO/IMO)']);

  const CATEGORIES = {
    engineering: {
      label: 'Engineering', color: '#2563eb',
      icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3m10-10h-3M5 12H2m15.36-7.36l-2.12 2.12M8.76 15.24l-2.12 2.12m0-10.72l2.12 2.12m8.48 8.48l-2.12-2.12" stroke-linecap="round"/>',
      exams: ['JEE Main Exam', 'JEE Advanced Exam', 'GATE', 'KIITEE', 'LPUNEST', 'MET', 'SRMJEE', 'VITEEE', 'GUJCET', 'KEAM', 'KCET', 'TS EAMCET (EAPCET)', 'COMEDK UGET', 'WBJEE', 'AP EAMCET', 'DPU CET', 'AMET Entrance Exam', 'IISER Aptitude Test', 'NATA', 'TS EAMCET Exam', 'MHT CET Exam', 'VEE', 'UPESEAT Exam', 'BITSAT Exam'],
    },
    medicine: { label: 'Medicine', color: '#dc2626', icon: '<path d="M12 4v16m8-8H4" stroke-linecap="round"/>', exams: ['NEET UG', 'NEET PG', 'AIIMS INI-CET', 'JIPMER Exam', 'FMGE', 'NEET SS', 'KEAM Medical'] },
    design: { label: 'Design', color: '#d946ef', icon: '<path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke-linecap="round" stroke-linejoin="round"/>', exams: ['NID DAT', 'NIFT Entrance Exam', 'UCEED', 'CEED', 'Pearl Academy Entrance', 'Srishti Aptitude Test'] },
    law: { label: 'Law', color: '#ca8a04', icon: '<path d="M12 3v18M5 7l3 9a4 4 0 006 0l3-9M3 21h18" stroke-linecap="round" stroke-linejoin="round"/>', exams: ['CLAT', 'AILET', 'LSAT India', 'SLAT', 'MH CET Law', 'AIBE'] },
    management: { label: 'Management and Business Administration', color: '#0891b2', icon: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4" stroke-linecap="round"/>', exams: ['CAT', 'XAT', 'SNAP', 'NMAT', 'CMAT', 'ATMA', 'IIFT Exam'] },
    university: { label: 'University', color: '#7c3aed', icon: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" stroke-linecap="round" stroke-linejoin="round"/>', exams: ['CUET UG', 'CUET PG', 'IPU CET', 'BHU UET', 'JNUEE'] },
    others: { label: 'Others', color: '#db2777', icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', exams: ['UPSC Civil Services', 'SSC CGL', 'Banking (IBPS PO)', 'Railways RRB NTPC', 'Defence (NDA/CDS)'] },
    school: { label: 'School', color: '#4338ca', icon: '<path d="M3 21h18M5 21V10l7-4 7 4v11M9 21v-5h6v5" stroke-linecap="round" stroke-linejoin="round"/>', exams: ['NTSE', 'National Olympiads (NSO/IMO)', 'JNVST', 'NMMS'] },
  };

  const ORDER = ['engineering', 'medicine', 'design', 'law', 'management', 'university', 'others', 'school'];

  const SIDEBAR = [
    { key: 'exams', label: 'Exams', icon: '<path d="M9 12h6m-6 4h6M7 4h10a2 2 0 012 2v14l-4-2-3 2-3-2-4 2V6a2 2 0 012-2z" stroke-linecap="round" stroke-linejoin="round"/>' },
    { key: 'prep', label: 'Preparation Hub', icon: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V4a2 2 0 00-2-2H6.5A2.5 2.5 0 004 4.5v15z" stroke-linecap="round" stroke-linejoin="round"/>' },
    { key: 'courses', label: 'Courses', icon: '<path d="M22 10v6M2 10l10-5 10 5-10 5-10-5zm4 2.5v5c0 1 2.5 2.5 6 2.5s6-1.5 6-2.5v-5" stroke-linecap="round" stroke-linejoin="round"/>' },
    { key: 'colleges', label: 'Colleges', icon: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" stroke-linecap="round" stroke-linejoin="round"/>' },
    { key: 'admissions', label: 'College Admissions', icon: '<path d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/>' },
    { key: 'tools', label: 'Tools & Predictors', icon: '<path d="M3 17l6-6 4 4 8-8M21 7v6h-6" stroke-linecap="round" stroke-linejoin="round"/>' },
    { key: 'careers', label: 'Careers', icon: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" stroke-linecap="round"/>' },
  ];

  const EXTERNAL = [
    { key: 'articles', label: 'Articles & Guides' },
    { key: 'foreign', label: 'Foreign Universities in India', badge: true },
  ];

  const PLACEHOLDER_COPY = {
    prep: 'Study plans, mock tests and revision schedules for', 
    courses: 'Degree and diploma programs accepted through',
    colleges: 'Institutes that admit students via', 
    admissions: 'Admission timelines and cutoffs linked to',
    tools: 'Rank predictors and eligibility calculators for', 
    careers: 'Career paths that open up after',
  };

  // Render category bar buttons
  const renderCategoryBar = () => {
    return ORDER.map(key => {
      const cat = CATEGORIES[key];
      const active = key === openCategory;
      return (
        <button
          key={key}
          onClick={() => {
            if (openCategory === key) {
              setOpenCategory(null);
              setIsPanelOpen(false);
            } else {
              setOpenCategory(key);
              setSidebarKey('exams');
              setIsPanelOpen(true);
            }
          }}
          className={`flex items-center gap-1.5 shrink-0 whitespace-nowrap font-semibold text-sm ${
            active ? 'category-active' : 'text-gray-800 hover:text-indigo-900'
          } transition-colors relative pb-3 -mb-px`}
        >
          <svg className="w-4 h-4" fill="none" stroke={cat.color} viewBox="0 0 24 24" strokeWidth="2" dangerouslySetInnerHTML={{ __html: cat.icon }} />
          {cat.label}
          <svg className={`w-3.5 h-3.5 text-gray-400 transition-transform ${active ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={`cat-underline absolute left-0 right-0 -bottom-[1px] ${active ? '' : 'h-0'}`}></span>
        </button>
      );
    });
  };

  // Render sidebar
  const renderSidebar = () => {
    return (
      <>
        {SIDEBAR.map(item => {
          const active = item.key === sidebarKey;
          return (
            <li
              key={item.key}
              onClick={() => {
                setSidebarKey(item.key);
                setSearchQuery('');
              }}
              className={`side-item ${active ? 'active font-semibold' : 'text-gray-700'} flex items-center justify-between gap-2 px-4 py-2.5 rounded-r-md cursor-pointer transition-colors border-l-3 border-transparent`}
            >
              <span className="flex items-center gap-2.5 text-sm">
                <svg className={`w-4 h-4 ${active ? 'text-purple-700' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" dangerouslySetInnerHTML={{ __html: item.icon }} />
                {item.label}
              </span>
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </li>
          );
        })}
        <li className="border-t border-gray-100 my-2"></li>
        {EXTERNAL.map(item => (
          <li
            key={item.key}
            onClick={() => {
              setSidebarKey(item.key);
              setSearchQuery('');
            }}
            className={`side-item ${item.key === sidebarKey ? 'active font-semibold' : 'text-gray-700'} flex items-center justify-between gap-2 px-4 py-2.5 rounded-r-md cursor-pointer transition-colors border-l-3 border-transparent`}
          >
            <span className="text-sm flex flex-col">
              {item.label}
              {item.badge && (
                <span className="mt-1 w-fit bg-green-800 text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">New</span>
              )}
            </span>
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
        ))}
      </>
    );
  };

  // Render panel content
  const renderPanelContent = () => {
    const cat = CATEGORIES[openCategory];
    
    if (sidebarKey !== 'exams') {
      return (
        <div className="text-sm text-gray-500 max-w-md py-6">
          {PLACEHOLDER_COPY[sidebarKey] || 'Details'} <span className="font-semibold text-gray-800">{cat?.label}</span>.
          <p className="text-xs text-gray-400 mt-2">Coming soon.</p>
        </div>
      );
    }

    const filtered = cat?.exams?.filter(e => e.toLowerCase().includes(searchQuery.toLowerCase())) || [];
    const national = filtered.filter(e => NATIONAL.has(e));
    const stateLevel = filtered.filter(e => !NATIONAL.has(e));

    const group = (title, items) => {
      if (!items.length) return null;
      const cols = [[], [], []];
      items.forEach((name, i) => cols[i % 3].push(name));
      return (
        <div className="mb-6" key={title}>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-3">{title}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-2.5">
            {cols.map((col, idx) => (
              <div key={idx} className="space-y-2.5">
                {col.map(name => (
                  <a key={name} className="exam-link block text-sm text-gray-700 transition-colors hover:text-purple-700" href="#">
                    {name}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    };

    return (
      <>
        {group('National Level', national)}
        {group('State Level', stateLevel)}
        {filtered.length === 0 && <p className="text-sm text-gray-400 py-6">No exams match "{searchQuery}".</p>}
        <a className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-700 hover:text-purple-900 transition-colors mt-1" href="#">
          View all {cat?.label} exams
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </>
    );
  };

  return (
    <div className="relative">
      {/* Category Bar */}
      <div className="relative z-40 bg-white border-b border-gray-100 ">
        <div className="max-w-[1400px] mx-auto px-6 mt-4 ">
          <nav className="flex items-center gap-9 h-14 overflow-x-auto no-scrollbar">
            {renderCategoryBar()}
          </nav>
        </div>
        <div className="h-[3px] bg-gradient-to-r from-pink-50 via-purple-50 to-white"></div>
      </div>

      {/* Mega Menu Panel */}
      {isPanelOpen && openCategory && (
        <div className="relative z-30 bg-white border-b border-gray-100 shadow-xl">
          <div className="max-w-[1400px] mx-auto flex px-4">
            <aside className="w-64 flex-shrink-0 border-r border-gray-100 py-5">
              <ul className="space-y-1">{renderSidebar()}</ul>
            </aside>
            <section className="flex-1 py-5 pl-8">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  {CATEGORIES[openCategory]?.label} Entrance Exams
                </h3>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                    </svg>
                    <input
                      type="search"
                      placeholder="Search exams..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-52 pl-9 pr-3 py-2 text-sm border rounded-full focus:ring-2 focus:ring-purple-400 focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={() => {
                      setOpenCategory(null);
                      setIsPanelOpen(false);
                    }}
                    aria-label="Close menu"
                    className="text-gray-400 hover:text-red-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
              <div>{renderPanelContent()}</div>
            </section>
          </div>
        </div>
      )}

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    
        .side-item.active { background: #f5f3ff; border-left: 3px solid #7c3aed; color: #4c1d95; }
        .side-item:not(.active):hover { background: #faf9f7; }
        .exam-link:hover { color: #4c1d95; text-decoration: underline; text-underline-offset: 3px; }
        .panel-enter { animation: panelIn 0.25s ease; }
        @keyframes panelIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default MegaMenu;