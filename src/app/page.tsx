import React from "react";
import { Navbar } from "@/components/Navbar";
import { SectionRail } from "@/components/SectionRail";
import { MouseSpotlight } from "@/components/MouseSpotlight";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <MouseSpotlight />
      <Navbar />
      <SectionRail />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
