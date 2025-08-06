"use client";

import Layout from "./components/layout/Layout";
import HeroSection from "./components/sections/HeroSection";
// import SkillsScroll from "./components/sections/SkillsScroll";
import ProjectsSection from "./components/sections/ProjectsSection";

export default function Portfolio() {
  return (
    <Layout>
      <HeroSection />
      {/* <SkillsScroll /> */}
      <ProjectsSection />
    </Layout>
  );
}
