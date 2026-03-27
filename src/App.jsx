import { useEffect } from "react";
import { projectData } from "./config/projectData";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProjectOverview } from "./components/ProjectOverview";
import { MasterPlanSection } from "./components/MasterPlanSection";
import { BenefitsSection } from "./components/BenefitsSection";
import { AmenitiesSection } from "./components/AmenitiesSection";
import { LocationSection } from "./components/LocationSection";
import { TourSection } from "./components/TourSection";
import { GallerySection } from "./components/GallerySection";
import { UnitTypesSection } from "./components/UnitTypesSection";
import { InvestmentSection } from "./components/InvestmentSection";
import { LeadFormSection } from "./components/LeadFormSection";
import { ContactStickyBar } from "./components/ContactStickyBar";
import { TestimonialsOrTrustSection } from "./components/TestimonialsOrTrustSection";
import { Footer } from "./components/Footer";

function App() {
  useEffect(() => {
    document.title = projectData.seo.title;

    const descriptionTag = document.querySelector("meta[name='description']");
    if (descriptionTag) {
      descriptionTag.setAttribute("content", projectData.seo.description);
    }
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll(".reveal-on-scroll");
    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <Navbar data={projectData} />
      <main>
        <HeroSection data={projectData} />
        <ProjectOverview data={projectData} />
        <MasterPlanSection data={projectData} />
        <BenefitsSection data={projectData} />
        <AmenitiesSection data={projectData} />
        <LocationSection data={projectData} />
        <TourSection data={projectData} />
        <GallerySection data={projectData} />
        <UnitTypesSection data={projectData} />
        <InvestmentSection data={projectData} />
        <LeadFormSection data={projectData} />
        <TestimonialsOrTrustSection data={projectData} />
      </main>
      <Footer data={projectData} />
      <ContactStickyBar data={projectData} />
    </div>
  );
}

export default App;
