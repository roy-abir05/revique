// app/page.tsx
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatusQuo } from "@/components/StatusQuo";
import { CoreCapabilities } from "@/components/CoreCapabilities";
import { HowItWorks } from "@/components/HowItWorks";
import { AgentWorkforce } from "@/components/AgentWorkforce";
import { UnifiedWorkspace } from "@/components/UnifiedWorkspace";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Revique",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    publisher: {
      "@type": "Organization",
      name: "Revique Inc.",
      url: "https://www.revique.in",
      logo: "https://www.revique.in/logo.png",
    },
    description:
      "AI-native revenue operating system and intelligent CRM for B2B sales teams.",
  };

  return (
    <main className="bg-background text-foreground selection:bg-accent selection:text-black">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />
      <Hero />
      <StatusQuo />
      <CoreCapabilities />
      <HowItWorks />
      <AgentWorkforce />
      <UnifiedWorkspace />
      <FinalCTA />
      <Footer />
    </main>
  );
}
