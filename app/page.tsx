import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatusQuo } from "@/components/StatusQuo";
// import { CoreCapabilities } from "@/components/CoreCapabilities";
// import { HowItWorks } from "@/components/HowItWorks";
// import { AgentWorkforce } from "@/components/AgentWorkforce";
// import { UnifiedWorkspace } from "@/components/UnifiedWorkspace";
// import { FinalCTA } from "@/components/FinalCTA";
// import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-background text-foreground selection:bg-accent selection:text-black">
      <Navbar />
      <Hero />
      <StatusQuo />
      {/* <CoreCapabilities /> */}
      {/* <HowItWorks /> */}
      {/* <AgentWorkforce /> */}
      {/* <UnifiedWorkspace /> */}
      {/* <FinalCTA /> */}
      {/* <Footer /> */}
    </main>
  );
}