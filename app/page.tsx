import { MotionProvider } from "@/src/components/MotionProvider";
import { Navbar } from "@/src/components/Navbar";
import { Hero } from "@/src/components/Hero";
import { Ribbon } from "@/src/components/Ribbon";
import { AboutAndWork } from "@/src/components/AboutAndWork";
import { MoreWork } from "@/src/components/MoreWork";
import { DesignProcess } from "@/src/components/DesignProcess";
import { Experience } from "@/src/components/Experience";
import { SkillsAndEducation } from "@/src/components/SkillsAndEducation";
import { ContactFooter } from "@/src/components/ContactFooter";

export default function HomePage() {
  return (
    <MotionProvider>
      <Navbar />
      <main id="main-content" className="min-h-screen w-full">
        <Hero />
        <Ribbon />
        <AboutAndWork />
        <MoreWork />
        <DesignProcess />
        <Experience />
        <SkillsAndEducation />
      </main>
      <ContactFooter />
    </MotionProvider>
  );
}
