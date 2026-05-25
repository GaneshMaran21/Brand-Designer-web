import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { ServicesSection } from "@/components/sections/services-section";
import { VideoReel } from "@/components/sections/video-reel";
import { WorkCategoriesSection } from "@/components/sections/work-categories-section";
import { WorkMarquee } from "@/components/sections/work-marquee";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <WorkMarquee />
        <div className="section-divider mx-auto max-w-6xl px-4 sm:px-6" aria-hidden />
        <WorkCategoriesSection />
        <div className="section-divider mx-auto max-w-6xl px-4 sm:px-6" aria-hidden />
        <ProjectsGrid />
        <VideoReel />
        <div className="section-divider mx-auto max-w-6xl px-4 sm:px-6" aria-hidden />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
