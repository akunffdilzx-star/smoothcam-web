import { AcidMarquee, WavySvgDefs } from "@/components/AcidAccents";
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
        {/* Hidden SVG #wavy turbulence filter */}
        <WavySvgDefs />

        {/* Drifting 20-Second Liquid Chrome & Acid Background Blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div className="animate-liquid-drift amoeba-blob absolute -left-24 top-12 h-[340px] w-[340px] bg-gradient-to-tr from-[#CCFF00]/20 via-white/10 to-[#FF00FF]/20 blur-[90px]" />
          <div className="animate-liquid-drift amoeba-blob absolute right-[-8%] top-[28%] h-[400px] w-[400px] bg-gradient-to-bl from-[#FF00FF]/20 via-[#00F0FF]/15 to-transparent blur-[110px]" />
          <div className="animate-liquid-drift amoeba-blob absolute bottom-[8%] left-[18%] h-[320px] w-[320px] bg-gradient-to-tr from-[#00F0FF]/15 via-[#CCFF00]/15 to-transparent blur-[100px]" />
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
