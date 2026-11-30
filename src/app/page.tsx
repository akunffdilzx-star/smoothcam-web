import { AcidMarquee } from "@/components/AcidAccents";
import AppSummaryBar from "@/components/AppSummaryBar";
import CameraModesSection from "@/components/CameraModesSection";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import SmartFeaturesSection from "@/components/SmartFeaturesSection";

export default function HomePage() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-[#000000]">
        {/* Lightweight Radial Ambient Glows (no expensive CSS blur filters) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden [contain:strict]"
        >
          <div className="animate-liquid-drift absolute -left-28 top-6 h-[380px] w-[380px] bg-[radial-gradient(circle,rgba(204,255,0,0.16)_0%,rgba(255,0,255,0.08)_42%,transparent_70%)]" />
          <div className="animate-liquid-drift absolute right-[-12%] top-[24%] h-[440px] w-[440px] bg-[radial-gradient(circle,rgba(255,0,255,0.16)_0%,rgba(0,240,255,0.1)_45%,transparent_72%)]" />
          <div className="acid-noise absolute inset-0" />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col">
          {/* Top Acid Marquee */}
          <AcidMarquee variant="volt" />

          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <AppSummaryBar />
            <CameraModesSection />
            <SmartFeaturesSection />
          </main>
          <FooterSection />

          {/* Bottom Acid Marquee */}
          <AcidMarquee reverse variant="pink" />
        </div>
      </div>
    </LanguageProvider>
  );
}
