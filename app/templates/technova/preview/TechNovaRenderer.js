"use client";

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function TechNovaRenderer({ config }) {
  if (!config) return null;

  const sectionDefinitions = [
    { id: "header", label: "Header" },
    { id: "hero", label: "Hero" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "testimonials", label: "Testimonials" },
    { id: "cta", label: "Call to Action" },
    { id: "footer", label: "Footer" },
  ];

  const savedSections = Array.isArray(config.editorSections)
    ? config.editorSections
    : [];

  const getSectionStyle = (sectionId) => {
    const defaultIndex = sectionDefinitions.findIndex(
      (section) => section.id === sectionId
    );

    const savedSection = savedSections.find(
      (section) => section.id === sectionId
    );

    return {
      order: Number.isFinite(savedSection?.order)
        ? savedSection.order
        : defaultIndex,
      display: savedSection?.visible === false ? "none" : undefined,
    };
  };

  return (
    <main className="technova-site flex flex-col overflow-hidden bg-white font-sans">
      <div style={getSectionStyle("header")}>
        <Header config={config} />
      </div>

      <div style={getSectionStyle("hero")}>
        <Hero config={config} />
      </div>

      <div style={getSectionStyle("about")}>
        <About config={config} />
      </div>

      <div style={getSectionStyle("services")}>
        <Services config={config} />
      </div>

      <div style={getSectionStyle("projects")}>
        <Projects config={config} />
      </div>

      <div style={getSectionStyle("testimonials")}>
        <Testimonials config={config} />
      </div>

      <div style={getSectionStyle("cta")}>
        <CTA config={config} />
      </div>

      <div style={getSectionStyle("footer")}>
        <Footer config={config} />
      </div>
    </main>
  );
}
