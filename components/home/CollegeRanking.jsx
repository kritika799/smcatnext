// components/CollegeRanking.js
import React from 'react';

const CollegeRanking = () => {
  const colleges = [
    { name: 'IIT Madras Online Degree, Chennai', rank: '1 out of 40', stream: 'Overall', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkhsKH9i3LPftScCJ0slodklNuHshp8rP1R9bcaQGHGzqf4jskPhLjiycXuZGA8RLIDoLcCItS1LkNfuizkG-jRyVYfW4Wk8UEuSRNe60sMTk8rvu7n84_Xkldlb5vwtyKogAsqBASQQ9pEe8XabhJJHAOCaRyKWN5hAnzAtxwud24Oq_WWY7C_neUzie0P-lYcF_B9aryAD8CsM6-MBYdOe8bTQiA1N4D6GTzkBZzzPrLmdTqael_' },
    { name: 'Amity University Online, Noida', rank: '2 out of 40', stream: 'Overall', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjjPN6gilgluRCu_XmmNp-m7v858XJvNxrAJC2A4moATO5wbysc0-Lw81c4XQ5dD8MvdrF9vcJz1yJZVSdXJAzEi4c4tA3KZgOK-04tQb--rNMObWTjw23Fe2QvaLWHLWcBrwdTXclxPbLi2Szp5DVKUP0B3ZAUV2yzTfX0QUT31jKR8qKrJwGVWVGnXiYTqYSh_0sA13PYzcIvCUk4hTHA3Ua0Td5W9hq9BWFVWlssAWrk5wpVGcK' },
    { name: 'Online Manipal, Jaipur', rank: '3 out of 40', stream: 'Overall', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW8jKcnHIQPa-uaXx6zQ8bF-e3TWoO_hEv5ZQn3BkMXHRn1dPjomCX4x5UzzKBt-kHphaRIJHhUWauK0gt7kw7a7lqFJOpVeipQ9P7RuAT8kvWY7KAQ5ZDYYwEXaqNUjS6O1KLNfPStZurdj7lWgs5hjvYkmHXPTeciYJdkyzJqjg7Nps7yXJWvnaxcv06DCia2TAaV8IchrNZ6man15O0b2KPouzbh_4O2bkxhqtqdRaY51H30KnT' },
    { name: 'Chandigarh University Online, Mohali', rank: '4 out of 40', stream: 'Overall', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5kdTPbDpOhrxpAwPUSRjvBsAzq__h-pl0dxE70IbprVODeHjG20RWJgzlhNqGaz_FLr0_HeZJQ5gbkSCh8UGA9POHSx3NDCe_6vJtB9W4ZfLFlqGrsQjsuhbmodrzRKZSVSKqqLElNXdLqsufvg8Qqs-Ul91RKsBPMCs4diAaTWemdusQ_zZ-YnLYy-Ko4vRF_DdxN7fWhvmUVsEhRPv_dPqDethiZ6qbpFVdJSuYaAlwgbUoptwM' },
    { name: 'LPU Online, Jalandhar', rank: '5 out of 40', stream: 'Overall', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9gAcTvo1XZ5LTag21n1-cnS1vuPGlSfE-WTXBfJQw8c32yYzCPb3IksWLAniA16PBCFsRnBRG6Ct_erjYXVvR2QoeFK1PsR2m-Kx7gHum4b80FDrBS5xh3A9aV3V_igKshA30jo4UYFPxpCm0_OaX-dg57LaaU0jh1NjWuNjxr-tDsB3oe5amfu4Va4uELbhKFNp9mMrrMx_M4zyPSTv3x45xZnm4AV3n_fL5316_vjziY_OHHFiw' },
    { name: 'Jain (Deemed-to-be University) Online, Bangalore', rank: '6 out of 40', stream: 'Overall', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRvPxhIp_KhPPIHKqBS0RAQPS_jxgCf-7AowIesZ4ujb9rdtCnTYJhSszP-lnW2WTXYe3zYEuFgqFq4lM0mUwA1L1PMj-qobns4Ifkoq0AIPQa0jhOu4Damvk1bZb8DMOMtODdogmDJsu1m2DNVdwtBvcsbL-8shizTU2wJjEPVUwAIqG8QcA8v5UDPFeFOqH-PKaWyTkAhN1e77pks3jMBiWld37CdJgKVt781yiWudqhb_lN9dxD' },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto px-8 py-16 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold text-gray-900">College Ranking 2026</h1>
        <a className="font-bold underline text-blue-600 hover:text-blue-800 transition-all" href="#">View all Colleges</a>
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4 pb-2 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative shrink-0">
            <select className="appearance-none w-full pl-4 pr-20 py-2 border border-gray-300 rounded-lg bg-white text-base text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-red-600">
              <option>Ranking: 2026</option>
              <option>Ranking: 2025</option>
              <option>Ranking: 2024</option>
              <option>Ranking: 2023</option>
              <option>Ranking: 2022</option>
            </select>
          </div>
          <div className="relative shrink-0">
            <select className="appearance-none w-full pl-4 pr-20 py-2 border border-gray-300 rounded-lg bg-white text-base text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-red-600">
              <option>Programs</option>
              <option>B.Tech</option>
              <option>MBA</option>
              <option>M.Tech</option>
              <option>MBBS</option>
              <option>B.Sc</option>
              <option>B.Com</option>
              <option>LLB</option>
              <option>B.Arch</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 w-full md:w-auto relative">
          <span className="text-base text-gray-600 shrink-0">Agencies:</span>
          <div className="relative flex items-center flex-grow overflow-hidden">
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1 px-8 flex-grow scroll-smooth whitespace-nowrap">
              <button className="shrink-0 px-4 py-1.5 border-2 border-red-600 rounded-lg bg-white font-bold text-red-600 transition-all">SuggestMyCollege</button>
              <button className="shrink-0 px-4 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-600 hover:bg-gray-100 transition-all">Indiatoday</button>
              <button className="shrink-0 px-4 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-600 hover:bg-gray-100 transition-all">The Week</button>
              <button className="shrink-0 px-4 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-600 hover:bg-gray-100 transition-all">NIRF</button>
              <button className="shrink-0 px-4 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-600 hover:bg-gray-100 transition-all">Outlook</button>
              <button className="shrink-0 px-4 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-600 hover:bg-gray-100 transition-all">IIRF</button>
              <button className="shrink-0 px-4 py-1.5 border border-gray-300 rounded-lg bg-white text-gray-600 hover:bg-gray-100 transition-all">TOI</button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border border-gray-300 rounded-lg bg-white overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 font-bold text-sm text-gray-900 border-b border-gray-300">
            <tr>
              <th className="p-4 font-bold text-sm w-1/2 md:w-3/5">College</th>
              <th className="p-4 font-bold text-sm w-1/4 md:w-1/5">Ranking</th>
              <th className="p-4 font-bold text-sm w-1/4 md:w-1/5 hidden sm:table-cell">Streams</th>
            </tr>
          </thead>
          <tbody className="text-base text-gray-900">
            {colleges.map((college, idx) => (
              <tr key={idx} className={`border-b border-gray-300 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100 transition-colors group`}>
                <td className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-gray-300 bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden p-1">
                    <img className="w-full h-full object-contain" src={college.img} alt={college.name} />
                  </div>
                  <span className="group-hover:text-red-600 transition-colors">{college.name}</span>
                </td>
                <td className="p-4 text-gray-600">{college.rank}</td>
                <td className="p-4 text-gray-600 hidden sm:table-cell">{college.stream}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CollegeRanking;