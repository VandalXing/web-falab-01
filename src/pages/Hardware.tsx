import HeroSection from "@/components/hardware/HeroSection";
import TimelineSection from "@/components/hardware/TimelineSection";
import ModuleSection from "@/components/hardware/ModuleSection";
import CrossRefSection from "@/components/hardware/CrossRefSection";
import ReferencesSection from "@/components/hardware/ReferencesSection";

export default function Hardware() {
  return (
    <div style={{ background: "#FAF8F5" }}>
      <HeroSection />
      <TimelineSection />
      <ModuleSection />
      <CrossRefSection />
      <ReferencesSection />
    </div>
  );
}
