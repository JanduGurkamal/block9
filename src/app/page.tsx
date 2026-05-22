import { CTA } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { InnovationEcosystem } from "@/components/trust/innovation-ecosystem";
import { PartnerNetwork } from "@/components/trust/partner-network";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PageLoader } from "@/components/layout/page-loader";
import { MouseGlow } from "@/components/ui/mouse-glow";

export default function Home() {
  return (
    <>
      <PageLoader />
      <MouseGlow />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <PartnerNetwork />
        <InnovationEcosystem />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
