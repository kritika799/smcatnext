// components/PopularInstitutions.js
import React from 'react';

const PopularInstitutions = () => {
  const institutions = [
    { 
      name: 'IIT Bombay', 
      avgPackage: '₹23.5 LPA', 
      fees: '₹2.1 Lakhs', 
      tag: 'Top Ranked',
      bg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSJHpVGt11Q2ztTxKA3jJm4rr731tfkU2hXjW_SxtMzIHy4Bp8BqwY9uYttj-R9GeDmNKmWbiOl2i4cEBgsH-RUwW5RminEQJJ6DcxVOf8GA_tQdOjlUt8dSgV3bN95Dm4VpXY-doAl11e77LwGth6cpAkft9kxUZ_yzkN6f_9ENa82fQntOWkgg0g9CZWc76iHAvU_32D_-TCrl9MOzWJ1MqXxQ8LI33EnPouEjlO-EYlokOMjPrI' 
    },
    { 
      name: 'IIM Ahmedabad', 
      avgPackage: '₹32.8 LPA', 
      fees: '₹12.5 Lakhs', 
      tag: 'Management Tier-1',
      bg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0siEtpiswNMzSmanZ-WpxFOQG79PniTvXtQgtgSOZLLx-CzBmn18ta0Z_eiBA5zUaoHRUr70sEnII7FRGXgeRM_d1nrsUYsQzMP4Cug9TTV136jVL12B5BYQwH6XWjPTRqNwyyJwBQlUlgPa1Bx9jwnasC_L9W-E0lw7yKBnGe7xLwasMgiMN0qu4kozEGpMcr60yUpdd4ALTSdZSxvhHOCHnv_QRrht23j1qr2BWqSMBRDAIUddQ' 
    },
    { 
      name: 'BITS Pilani', 
      avgPackage: '₹18.2 LPA', 
      fees: '₹5.5 Lakhs', 
      tag: 'Tech Pioneer',
      bg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdaQz8_C5DSDar5raIBRNn43Adw9kOm-LSBfnnC4ySPgo5pjucXw0BEoiVQBwiqwEy-tMbOtUDAR5wHZmJA4MoDhq0JrSVQX0R8PVwhXmMwslBr1kmVqTa8QZJnFqxXu8-ZNmu15nk1tdcrw500DfMhg_E0igwVTM61vaKeU4-Xjxg7yIWASlqnLfUnk1FzJviZR7iR16VbE9FojTdGyjw7n7yQrQa-ZOe2klF1TBJDW8XPoX11NVl' 
    },
    { 
      name: 'BITS Pilani', 
      avgPackage: '₹18.2 LPA', 
      fees: '₹5.5 Lakhs', 
      tag: 'Tech Pioneer',
      bg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdaQz8_C5DSDar5raIBRNn43Adw9kOm-LSBfnnC4ySPgo5pjucXw0BEoiVQBwiqwEy-tMbOtUDAR5wHZmJA4MoDhq0JrSVQX0R8PVwhXmMwslBr1kmVqTa8QZJnFqxXu8-ZNmu15nk1tdcrw500DfMhg_E0igwVTM61vaKeU4-Xjxg7yIWASlqnLfUnk1FzJviZR7iR16VbE9FojTdGyjw7n7yQrQa-ZOe2klF1TBJDW8XPoX11NVl' 
    },
  ];

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto mb-10 ">
        <h2 className="text-3xl font-bold text-gray-900">POPULAR INSTITUTIONS</h2>
      </div>
      <div className="flex gap-8 overflow-x-auto no-scrollbar pb-8 px-10 py-0.5 justify-center">
        {institutions.map((inst, idx) => (
          <div key={idx} className="min-w-[350px] bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-300 shrink-0">
            <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: `url('${inst.bg}')` }}></div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded text-xs font-semibold">{inst.tag}</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">{inst.name}</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <span className="block text-xs text-gray-600">Avg Package</span>
                  <span className="text-xl font-semibold text-red-600">{inst.avgPackage}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl">
                  <span className="block text-xs text-gray-600">Annual Fees</span>
                  <span className="text-xl font-semibold text-red-600">{inst.fees}</span>
                </div>
              </div>
              <button className="w-full py-3 bg-gray-800 text-white font-semibold rounded-xl hover:bg-gray-700 transition">Explore Campus</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularInstitutions;