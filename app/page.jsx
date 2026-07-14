'use client'
import { useState } from "react";
import Image from "next/image";
import Navbar from "../components/common/Navbar";
// import Megamenu from "../components/home/Megamenu"
import MegaMenu from '../components/home/Megamenu';
import HeroVideoSection from '../components/home/HeroVideoSection';
import SmartComparisonModule from '../components/home/SmartComparisonModule';
import ClosingSoon from '../components/home/ClosingSoon';
import CollegeRanking from '../components/home/CollegeRanking';
import TopCollegesIndia from '../components/home/TopCollegesIndia';
import PopularInstitutions from '../components/home/PopularInstitutions';
import EducationalHubs from '../components/home/EducationalHubs';
import TrustSection from '../components/home/TrustSection';
import CareerScholarshipBanners from '../components/home/CareerScholarshipBanners';
import AdmissionExamNews from '../components/home/AdmissionExamNews';
import ExamsIndia from '../components/home/ExamsIndia';
import AppSection from '../components/home/AppSection ';
import Footer from '../components/common/Footer';
export default function Home() {

  // Inside your component
const [openCategory, setOpenCategory] = useState(null);
const [sidebarKey, setSidebarKey] = useState('exams');
const [searchQuery, setSearchQuery] = useState('');
const [isPanelOpen, setIsPanelOpen] = useState(false);
  return (
   <div>
    <Navbar />
   <MegaMenu
  openCategory={openCategory}
  setOpenCategory={setOpenCategory}
  sidebarKey={sidebarKey}
  setSidebarKey={setSidebarKey}
  searchQuery={searchQuery}
  setSearchQuery={setSearchQuery}
  isPanelOpen={isPanelOpen}
  setIsPanelOpen={setIsPanelOpen}
/>
<HeroVideoSection />
<SmartComparisonModule />
<ClosingSoon/>
<CollegeRanking />
<TopCollegesIndia/>
<PopularInstitutions />
 <EducationalHubs />
<TrustSection/>
<CareerScholarshipBanners />
<AdmissionExamNews/>
<ExamsIndia />
<AppSection />
<Footer />
   </div>
  );
}