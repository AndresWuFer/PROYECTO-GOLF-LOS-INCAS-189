import { useEffect } from "react";
import { projectData } from "./config/projectData";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProjectOverview } from "./components/ProjectOverview";
import { BenefitsSection } from "./components/BenefitsSection";
import { LocationSection } from "./components/LocationSection";
import { TourSection } from "./components/TourSection";
import { GallerySection } from "./components/GallerySection";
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

  return (
    <div className="app-shell">
      <Navbar data={projectData} />
      <main>
        <HeroSection data={projectData} />
        <ProjectOverview data={projectData} />
        <BenefitsSection data={projectData} />
        <LocationSection data={projectData} />
        <TourSection data={projectData} />
        <GallerySection data={projectData} />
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
