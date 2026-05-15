import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import LiveStream from "@/components/LiveStream";
import ProjectTracker from "@/components/ProjectTracker";
import SalvationCall from "@/components/SalvationCall";
import DailyBread from "@/components/DailyBread";
import Updates from "@/components/Updates";
import Gallery from "@/components/Gallery";
import CommunityInvite from "@/components/CommunityInvite";
import LiveTV from "@/components/LiveTV";
import BibleSchool from "@/components/BibleSchool";
import Testimonies from "@/components/Testimonies";
import BottomNav from "@/components/BottomNav";

export default function Home() {
  return (
    <div className="min-h-screen pb-20">
      <Header />
      <ContactSection />
      <LiveStream />
      <ProjectTracker />
      <SalvationCall />
      <DailyBread />
      <Updates />
      <Gallery />
      <CommunityInvite />
      <LiveTV />
      <BibleSchool />
      <Testimonies />
      <BottomNav />
    </div>
  );
}
