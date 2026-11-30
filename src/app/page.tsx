import CameraModesSection from "@/components/CameraModesSection";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import ReleaseAndNarrativeSection from "@/components/ReleaseAndNarrativeSection";
import ShowcaseGridSection from "@/components/ShowcaseGridSection";
import SmartFeaturesSection from "@/components/SmartFeaturesSection";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function HomePage() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="flex min-h-screen flex-col overflow-x-hidden bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <ReleaseAndNarrativeSection />
            <ShowcaseGridSection />
            <CameraModesSection />
            <SmartFeaturesSection />
          </main>
          <FooterSection />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
