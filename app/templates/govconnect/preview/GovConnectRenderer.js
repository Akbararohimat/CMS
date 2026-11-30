"use client";

import Header from "../components/Header";
import Hero from "../components/Hero";
import QuickAccess from "../components/QuickAccess";
import About from "../components/About";
import Values from "../components/Values";
import Services from "../components/Services";
import Information from "../components/Information";
import Announcements from "../components/Announcements";
import Agenda from "../components/Agenda";
import Transparency from "../components/Transparency";
import Footer from "../components/Footer";

export default function GovConnectRenderer({ config }) {
  if (!config) return null;

  const sectionDefinitions = [
    { id: "header", label: "Header" },
    { id: "hero", label: "Hero" },
    { id: "quickAccess", label: "Akses Cepat" },
    { id: "about", label: "Tentang Kami" },
    { id: "values", label: "Nilai Kami" },
    { id: "services", label: "Layanan" },
    { id: "information", label: "Informasi Publik" },
    { id: "announcements", label: "Pengumuman" },
    { id: "agenda", label: "Agenda" },
    { id: "transparency", label: "Transparansi" },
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
    <main className="govconnect-site flex flex-col overflow-hidden bg-white font-sans">
      <div style={getSectionStyle("header")}>
        <Header config={config} />
      </div>

      <div style={getSectionStyle("hero")}>
        <Hero config={config} />
      </div>

      <div style={getSectionStyle("quickAccess")}>
        <QuickAccess config={config} />
      </div>

      <div style={getSectionStyle("about")}>
        <About config={config} />
      </div>

      <div style={getSectionStyle("values")}>
        <Values config={config} />
      </div>

      <div style={getSectionStyle("services")}>
        <Services config={config} />
      </div>

      <div style={getSectionStyle("information")}>
        <Information config={config} />
      </div>

      <div style={getSectionStyle("announcements")}>
        <Announcements config={config} />
      </div>

      <div style={getSectionStyle("agenda")}>
        <Agenda config={config} />
      </div>

      <div style={getSectionStyle("transparency")}>
        <Transparency config={config} />
      </div>

      <div style={getSectionStyle("footer")}>
        <Footer config={config} />
      </div>
    </main>
  );
}
