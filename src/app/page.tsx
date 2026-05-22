import { CTA } from "@/components/sections/cta";
import { CaseStudies } from "@/components/sections/case-studies";
import { Hero } from "@/components/sections/hero";
import { Metrics } from "@/components/sections/metrics";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Accreditations } from "@/components/sections/accreditations";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustedBy } from "@/components/sections/trusted-by";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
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
        <TrustedBy />
        <Services />
        <WhyChooseUs />
        <Process />
        <CaseStudies />
        <Metrics />
        <Testimonials />
        <Accreditations />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
