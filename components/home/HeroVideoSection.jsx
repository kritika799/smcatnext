// If you need a more customized version with props
// components/HeroVideoSection.js (with props)

import React from 'react';
import { MdAutoAwesome } from "react-icons/md";
import { LuChevronDown } from "react-icons/lu";

const HeroVideoSection = ({ 
  videoSrc = '/assets/herosection.mp4',
  headingText = "FIND & COMPARE",
  highlightedText = "YOUR DREAM",
  subheadingText = "India's Most Advanced College Search Engine to Compare Fees, Placements, Rankings, Cutoffs and Reviews in Seconds.",
  searchPlaceholder = "Search & Compare Colleges with India's Smartest AI Search Engine",
  badgeText = "INDIA'S BEST SMART COMPARISON ENGINE",
  buttonText = "SEARCH"
}) => {
  return (
    <section className="relative w-full h-[820px] pt-[72px] overflow-visible">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/15"></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/15"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto h-full px-8 flex flex-col items-center pt-20">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-white text-4xl md:text-6xl font-black tracking-tight leading-none whitespace-nowrap drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            {headingText}
            <span className="mx-2 bg-gradient-to-r from-red-500 via-yellow-400 to-red-600 bg-clip-text text-transparent font-extrabold">
              {highlightedText}
            </span>
            COLLEGES
          </h1>
          <p className="text-gray-200 text-2xl mt-5 max-w-3xl mx-auto leading-relaxed">
            {subheadingText}
          </p>
        </div>

        {/* AI Search Badge */}
        <div className="w-full flex justify-center mt-10">
          <div className="relative w-4/5 max-w-5xl p-[3px] rounded-full shadow-2xl overflow-hidden">
            {/* Flowing animated gradient border */}
            <div className="absolute inset-0 flowing-border"></div>

            <div className="relative bg-white rounded-full h-[60px] flex items-center px-8">
              <div className="flex-1 text-center">
                <span className="italic text-gray-700 text-xl">
                  {searchPlaceholder}
                </span>
              </div>
              <button>
   <MdAutoAwesome className="text-4xl text-yellow-500" />
              </button>
            </div>
          </div>
        </div>

        {/* Search Form */}
        <div className="relative w-full mt-10">
          <div className="bg-white rounded-2xl p-8 pb-12 shadow-[0_20px_60px_rgba(0,0,0,0.18)] flex flex-col items-center relative">
            {/* Top Badge */}
            <div className="flex w-full mb-6">
              <span className="ml-auto bg-red-600 text-white text-[11px] px-4 py-2 rounded-full font-bold">
                {badgeText}
              </span>
            </div>

            {/* Search Form Grid */}
            <div className="w-full grid md:grid-cols-4 border border-gray-200 rounded-xl overflow-hidden shadow-sm divide-x divide-gray-200">
              {/* Program */}
              <div className="group relative p-5 bg-red-50 hover:bg-red-100/70 transition-colors duration-200">
                <label className="text-xs text-red-600 font-bold uppercase mb-2 block tracking-wide">
                  Program
                </label>
                <select className="w-full bg-transparent text-lg font-bold border-none focus:ring-0 outline-none cursor-pointer appearance-none pr-6 truncate">
                  <option>Select Program</option>
                  <option>Computer Science</option>
                  <option>Mechanical Engineering</option>
                  <option>Civil Engineering</option>
                  <option>Electrical Engineering</option>
                  <option>Electronics & Communication</option>
                  <option>Artificial Intelligence</option>
                  <option>Data Science</option>
                  <option>MBA</option>
                  <option>BCA</option>
                  <option>BBA</option>
                  <option>MBBS</option>
                  <option>Law</option>
                </select>
                <LuChevronDown className="pointer-events-none absolute right-5 bottom-6 text-red-500 group-hover:translate-y-0.5 transition-transform duration-200" />
              </div>

              {/* State */}
              <div className="group relative p-5 hover:bg-gray-50 transition-colors duration-200">
                <label className="text-xs text-red-600 font-bold uppercase mb-2 block tracking-wide">
                  State
                </label>
                <select className="w-full bg-transparent text-lg font-bold border-none focus:ring-0 outline-none cursor-pointer appearance-none pr-6 truncate">
                  <option>Select State</option>
                  <option>Delhi</option>
                  <option>Uttar Pradesh</option>
                  <option>Bihar</option>
                  <option>Haryana</option>
                  <option>Punjab</option>
                  <option>Rajasthan</option>
                  <option>Maharashtra</option>
                  <option>Karnataka</option>
                  <option>Tamil Nadu</option>
                  <option>West Bengal</option>
                  <option>Gujarat</option>
                </select>
                <LuChevronDown className="pointer-events-none absolute right-5 bottom-6 text-gray-400 group-hover:translate-y-0.5 transition-transform duration-200" />
              </div>

              {/* City */}
              <div className="group relative p-5 hover:bg-gray-50 transition-colors duration-200">
                <label className="text-xs text-red-600 font-bold uppercase mb-2 block tracking-wide">
                  City
                </label>
                <select className="w-full bg-transparent text-lg font-bold border-none focus:ring-0 outline-none cursor-pointer appearance-none pr-6 truncate">
                  <option>Select City</option>
                  <option>Delhi</option>
                  <option>Noida</option>
                  <option>Greater Noida</option>
                  <option>Gurugram</option>
                  <option>Patna</option>
                  <option>Lucknow</option>
                  <option>Jaipur</option>
                  <option>Pune</option>
                  <option>Bengaluru</option>
                  <option>Chennai</option>
                  <option>Mumbai</option>
                </select>
                <LuChevronDown className="pointer-events-none absolute right-5 bottom-6 text-gray-400 group-hover:translate-y-0.5 transition-transform duration-200" />
              </div>

              {/* Fee Range */}
              <div className="group relative p-5 hover:bg-gray-50 transition-colors duration-200">
                <label className="text-xs text-red-600 font-bold uppercase mb-2 block tracking-wide">
                  Fee Range
                </label>
                <select className="w-full bg-transparent text-lg font-bold border-none focus:ring-0 outline-none cursor-pointer appearance-none pr-6 truncate">
                  <option>Under ₹2 Lakh</option>
                  <option>Under ₹5 Lakh</option>
                  <option>₹5 - ₹10 Lakh</option>
                  <option>₹10 - ₹15 Lakh</option>
                  <option>₹15 - ₹20 Lakh</option>
                  <option>Above ₹20 Lakh</option>
                </select>
                <LuChevronDown className="pointer-events-none absolute right-5 bottom-6 text-gray-400 group-hover:translate-y-0.5 transition-transform duration-200" />
              </div>
            </div>

            {/* Search Button */}
            <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2">
              <div className="relative inline-flex">
                {/* Breathing glow ring behind the button */}
                <span className="absolute inset-0 rounded-full bg-red-500 pulse-ring"></span>
                <span className="absolute inset-0 rounded-full bg-red-500 pulse-ring pulse-ring-delay"></span>

                <button className="relative overflow-hidden bg-red-600 hover:bg-red-700 text-white px-20 py-4 rounded-full font-black tracking-widest shadow-2xl transition duration-300 hover:scale-105">
                  <span className="relative z-10">{buttonText}</span>
                  {/* Shimmer sweep */}
                  <span className="shimmer-sweep"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .material-symbols-outlined {
          font-family: 'Material Symbols Outlined';
          font-weight: normal;
          font-style: normal;
          font-size: 24px;
          line-height: 1;
          letter-spacing: normal;
          text-transform: none;
          display: inline-block;
          white-space: nowrap;
          word-wrap: normal;
          direction: ltr;
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }

        /* Flowing gradient border for the AI search bar */
        .flowing-border {
          background: linear-gradient(
            90deg,
            #ef4444 0%,
            #facc15 25%,
            #3b82f6 50%,
            #ef4444 75%,
            #facc15 100%
          );
          background-size: 300% 100%;
          animation: flowGradient 4s linear infinite;
        }

        @keyframes flowGradient {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }

        /* Breathing glow ring behind the search button */
        .pulse-ring {
          animation: pulseRing 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .pulse-ring-delay {
          animation-delay: 1.2s;
        }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 0.55; }
          70% { transform: scale(1.35); opacity: 0; }
          100% { transform: scale(1.35); opacity: 0; }
        }

        /* Shimmer sweep across the button */
        .shimmer-sweep {
          position: absolute;
          top: 0;
          left: -150%;
          width: 60%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.55), transparent);
          transform: skewX(-20deg);
          animation: shimmerMove 3.2s ease-in-out infinite;
        }
        @keyframes shimmerMove {
          0% { left: -150%; }
          55% { left: 150%; }
          100% { left: 150%; }
        }
      `}</style>
    </section>
  );
};

export default HeroVideoSection;