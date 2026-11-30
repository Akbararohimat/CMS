"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Menu,
  X,
  Quote,
  Plus,
} from "lucide-react";

export default function EduProRenderer({ config }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!config) return null;

  const header = config.header || {};
  const hero = config.hero || {};
  const about = config.about || {};
  const programs = config.programs || {};
  const testimonials = config.testimonials || {};
  const cta = config.cta || {};
  const footer = config.footer || {};

  const navigation = Array.isArray(header.navigation)
    ? header.navigation
    : [];

  const programItems = Array.isArray(programs.items)
    ? programs.items
    : [];

  const testimonialItems = Array.isArray(testimonials.items)
    ? testimonials.items
    : [];

  const quickLinks = Array.isArray(footer.quickLinks)
    ? footer.quickLinks
    : [];

  const primaryButton = hero.primaryButton || {};
  const secondaryButton = hero.secondaryButton || {};
  const siteName = config.siteName || "EduPro";

  // Section configuration for customer website editor
  const sectionDefinitions = [
    { id: "header", label: "Header" },
    { id: "hero", label: "Hero" },
    { id: "about", label: "About" },
    { id: "programs", label: "Programs" },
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
      order:
        Number.isFinite(savedSection?.order)
          ? savedSection.order
          : defaultIndex,
      display: savedSection?.visible === false ? "none" : undefined,
    };
  };

  return (
    <main className="edupro-site flex flex-col overflow-hidden bg-[#F5F3EA] text-[#173D32]">
      <style>{`
        .edupro-site {
          --green: #173D32;
          --dark: #102C25;
          --cream: #F5F3EA;
          --lime: #C5D88A;
          --muted: #777D70;
          scroll-behavior: smooth;
        }

        .edupro-serif {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          letter-spacing: -0.055em;
        }

        .edupro-enter {
          animation: edupro-enter 0.8s ease both;
        }

        .edupro-enter-delay {
          animation: edupro-enter 0.8s 0.18s ease both;
        }

        .edupro-image {
          transition: transform 0.7s cubic-bezier(.2,.7,.2,1);
        }

        .edupro-program:hover .edupro-image {
          transform: scale(1.045);
        }

        .edupro-about-image {
          transition: transform 0.8s cubic-bezier(.2,.7,.2,1);
        }

        .edupro-about-visual:hover .edupro-about-image {
          transform: scale(1.035);
        }

        .edupro-about-orbit {
          animation: edupro-orbit 18s linear infinite;
          transform-origin: center;
        }

        .edupro-about-plus {
          animation: edupro-plus 5s ease-in-out infinite;
        }

        @keyframes edupro-enter {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes edupro-orbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes edupro-plus {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(90deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .edupro-site *,
          .edupro-site *::before,
          .edupro-site *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* HEADER */}
      <header
        style={getSectionStyle("header")}
        className="relative z-50 border-b border-[#173D32]/10 bg-[#F5F3EA] text-[#173D32]"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12">
          <a href="#home" className="flex items-center gap-3">
            {config.logo ? (
              <img
                src={config.logo}
                alt={`${siteName} logo`}
                className="h-10 w-10 object-contain"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173D32] text-[#C5D88A]">
                <GraduationCap size={22} />
              </div>
            )}

            <span className="text-xl font-bold tracking-tight">
              {siteName}
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {navigation.map((item, index) => (
              <a
                key={index}
                href={item.href || "#"}
                className="text-[13px] font-medium opacity-75 transition hover:opacity-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {header.buttonText && (
              <a
                href={header.buttonHref || "#contact"}
                className="hidden items-center gap-3 rounded-full bg-[#173D32] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#102C25] sm:inline-flex"
              >
                {header.buttonText}
                <ArrowUpRight size={15} />
              </a>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((value) => !value)}
              aria-label={
                mobileMenuOpen ? "Close navigation" : "Open navigation"
              }
              aria-expanded={mobileMenuOpen}
              className="rounded-full p-2 transition hover:bg-[#173D32]/10 lg:hidden"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="border-t border-[#173D32]/10 bg-[#F5F3EA] px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-5">
              {navigation.map((item, index) => (
                <a
                  key={index}
                  href={item.href || "#"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium"
                >
                  {item.label}
                </a>
              ))}

              {header.buttonText && (
                <a
                  href={header.buttonHref || "#contact"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex justify-center rounded-full bg-[#173D32] px-5 py-3 text-sm font-semibold text-white"
                >
                  {header.buttonText}
                </a>
              )}
            </div>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        style={getSectionStyle("hero")}
        className="relative overflow-hidden bg-[#F5F3EA]"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-20">
          <div className="edupro-enter relative z-10">
            {hero.badgeText && (
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#173D32]/15 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-[#91A85D]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#52665A]">
                  {hero.badgeText}
                </span>
              </div>
            )}

            <h1 className="edupro-serif max-w-3xl text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.98] text-[#173D32]">
              {hero.heading}
              {hero.highlightText && (
                <>
                  {" "}
                  <span className="italic text-[#8A9C5B]">
                    {hero.highlightText}
                  </span>
                </>
              )}
            </h1>

            {hero.description && (
              <p className="mt-7 max-w-lg text-base leading-8 text-[#777D70] sm:text-lg">
                {hero.description}
              </p>
            )}

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {primaryButton.text && (
                <a
                  href={primaryButton.href || "#programs"}
                  className="inline-flex items-center gap-4 rounded-full bg-[#173D32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#102C25]"
                >
                  {primaryButton.text}
                  <ArrowUpRight size={17} />
                </a>
              )}

              {secondaryButton.text && (
                <a
                  href={secondaryButton.href || "#about"}
                  className="inline-flex items-center gap-3 px-3 py-3 text-sm font-semibold text-[#173D32] transition hover:text-[#8A9C5B]"
                >
                  {secondaryButton.text}
                  <span className="h-px w-7 bg-current" />
                </a>
              )}
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="edupro-enter-delay relative">
            <div className="relative overflow-hidden bg-[#DCE4C8]">
              {hero.backgroundImage ? (
                <img
                  src={hero.backgroundImage}
                  alt={hero.heading || "Education"}
                  className="aspect-[5/4] w-full object-cover lg:aspect-[4/4.2]"
                />
              ) : (
                <div className="relative flex aspect-[5/4] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#E4E9D6] via-[#CBD8B3] to-[#AFC18E] p-7 sm:p-10 lg:aspect-[4/4.2] lg:p-12">
                  <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#173D32]/15" />
                  <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#173D32]/15" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#52665A]">
                      A place to grow
                    </span>
                    <ArrowUpRight size={24} className="text-[#173D32]" />
                  </div>

                  <div className="relative">
                    <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-[#173D32] text-[#C5D88A] sm:h-24 sm:w-24">
                      <GraduationCap size={48} strokeWidth={1.2} />
                    </div>

                    <p className="edupro-serif max-w-md text-5xl leading-[1.02] text-[#173D32] sm:text-6xl">
                      Learn with purpose.
                    </p>

                    <div className="mt-8 flex items-center justify-between border-t border-[#173D32]/20 pt-5">
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#52665A]">
                        Discover your potential
                      </span>
                      <BookOpen size={20} className="text-[#173D32]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="absolute -bottom-5 -left-5 hidden h-24 w-24 items-center justify-center rounded-full bg-[#C5D88A] text-[#173D32] sm:flex">
              <ArrowUpRight size={34} strokeWidth={1.3} />
            </div>
          </div>
        </div>

        <div className="border-t border-[#173D32]/10">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777D70]">
              Education · Growth · Opportunity
            </p>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#173D32]"
            >
              Discover more <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      {(about.heading || about.description || about.image) && (
        <section
          id="about"
          style={getSectionStyle("about")}
          className="relative overflow-hidden bg-white py-24 lg:py-36"
        >
          <div className="mx-auto grid max-w-[1440px] items-center gap-20 px-6 lg:grid-cols-[1fr_0.95fr] lg:gap-28 lg:px-12">

            {/* ABOUT VISUAL */}
            <div className="edupro-about-visual relative mx-auto w-full max-w-[580px] lg:mx-0">
              <div className="absolute -left-8 -top-8 h-36 w-36 bg-[#EAEDE1] sm:-left-12 sm:-top-12 sm:h-48 sm:w-48" />

              <div className="relative z-10 ml-5 mr-8 mt-5 overflow-hidden bg-[#E8EBDD] sm:ml-8 sm:mr-12 sm:mt-8">
                {about.image ? (
                  <img
                    src={about.image}
                    alt={about.heading || "About EduPro"}
                    className="edupro-about-image aspect-[4/4.5] w-full object-cover"
                  />
                ) : (
                  <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden bg-gradient-to-br from-[#E4E9D6] via-[#CBD8B3] to-[#AFC18E]">
                    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#173D32]/15" />
                    <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full border border-[#173D32]/15" />

                    <div className="relative flex flex-col items-center text-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#173D32] text-[#C5D88A] sm:h-36 sm:w-36">
                        <GraduationCap size={66} strokeWidth={1} />
                      </div>
                      <p className="edupro-serif mt-7 text-4xl text-[#173D32] sm:text-5xl">
                        A world of learning
                      </p>
                      <span className="mt-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#52665A]">
                        Knowledge opens possibilities
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="absolute -bottom-7 right-0 z-20 w-[46%] bg-[#C5D88A] p-5 sm:-bottom-9 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#52665A]">
                    Our philosophy
                  </span>
                  <Plus size={18} className="edupro-about-plus text-[#173D32]" />
                </div>

                <p className="edupro-serif mt-4 text-3xl leading-none text-[#173D32] sm:text-4xl">
                  Learn.
                  <br />
                  Grow.
                  <br />
                  Thrive.
                </p>
              </div>

              <div className="absolute -bottom-10 left-0 z-20 hidden items-center gap-3 sm:flex">
                <span className="h-px w-10 bg-[#173D32]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#777D70]">
                  EduPro · About us
                </span>
              </div>

              <div className="absolute -right-5 top-8 z-0 hidden h-24 w-24 items-center justify-center sm:flex">
                <div className="edupro-about-orbit absolute inset-0 rounded-full border border-dashed border-[#8A9C5B]/60" />
                <div className="h-3 w-3 rounded-full bg-[#8A9C5B]" />
              </div>
            </div>

            {/* ABOUT CONTENT */}
            <div className="relative z-10 pt-4 lg:pt-0">
              <div className="mb-7 flex items-center gap-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#8A9C5B]">
                  {about.eyebrow || "ABOUT US"}
                </span>
                <span className="h-px w-12 bg-[#C5D88A]" />
                <span className="text-[10px] font-semibold tracking-wider text-[#A2A797]">
                  01 / 05
                </span>
              </div>

              {about.heading && (
                <h2 className="edupro-serif max-w-xl text-5xl leading-[1.06] text-[#173D32] sm:text-6xl lg:text-[4.5rem]">
                  {about.heading}
                  <span className="ml-2 inline-block text-[#8A9C5B]">.</span>
                </h2>
              )}

              <div className="mt-8 flex gap-5">
                <div className="w-1 shrink-0 bg-[#C5D88A]" />

                {about.description && (
                  <p className="max-w-lg whitespace-pre-line text-base leading-8 text-[#777D70] sm:text-[17px]">
                    {about.description}
                  </p>
                )}
              </div>

              {about.buttonText && (
                <a
                  href={about.buttonHref || "#programs"}
                  className="group mt-10 inline-flex items-center gap-5 border-b border-[#173D32] pb-4 text-sm font-bold text-[#173D32] transition hover:border-[#8A9C5B] hover:text-[#8A9C5B]"
                >
                  {about.buttonText}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAEDE1] transition group-hover:bg-[#C5D88A]">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
              )}

              <div className="mt-14 flex items-center gap-5 border-t border-[#173D32]/10 pt-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#173D32] text-[#C5D88A]">
                  <BookOpen size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#173D32]">
                    Education with purpose
                  </p>
                  <p className="mt-1 text-xs text-[#777D70]">
                    Every step begins with curiosity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PROGRAMS */}
      {(programs.heading || programItems.length > 0) && (
        <section
          id="programs"
          style={getSectionStyle("programs")}
          className="relative overflow-hidden bg-[#EAEDE1] py-24 lg:py-32"
        >
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <div className="grid gap-10 border-b border-[#173D32]/15 pb-12 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:pb-16">
              <div>
                {programs.eyebrow && (
                  <div className="mb-6 flex items-center gap-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#8A9C5B]">
                      {programs.eyebrow}
                    </span>
                    <span className="h-px w-12 bg-[#C5D88A]" />
                  </div>
                )}

                {programs.heading && (
                  <h2 className="edupro-serif max-w-3xl text-5xl leading-[1.04] text-[#173D32] sm:text-6xl lg:text-7xl">
                    {programs.heading}
                    <span className="text-[#8A9C5B]">.</span>
                  </h2>
                )}
              </div>

              {programs.description && (
                <p className="max-w-md pb-1 text-sm leading-8 text-[#777D70] sm:text-base">
                  {programs.description}
                </p>
              )}
            </div>

            {programItems.length > 0 && (
              <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
                {programItems.map((item, index) => (
                  <article
                    key={item.id || index}
                    className={`edupro-program group min-w-0 ${
                      index % 3 === 1 ? "lg:mt-14" : ""
                    }`}
                  >
                    <div className="relative overflow-hidden bg-[#D5DEC3]">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title || item.name || "Program"}
                          className={`edupro-image w-full object-cover ${
                            index % 3 === 1 ? "aspect-[4/4.7]" : "aspect-[4/4.2]"
                          }`}
                        />
                      ) : (
                        <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#DCE4C8] to-[#AFC18E] ${
                          index % 3 === 1 ? "aspect-[4/4.7]" : "aspect-[4/4.2]"
                        }`}>
                          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#173D32]/15" />
                          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[#173D32]/15" />
                          <BookOpen size={58} strokeWidth={1} className="relative text-[#173D32]/75" />
                        </div>
                      )}

                      <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F3EA] text-[11px] font-bold tracking-wide text-[#173D32]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#C5D88A] text-[#173D32] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight size={19} />
                      </div>
                    </div>

                    <div className="pt-6">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="h-px w-7 bg-[#8A9C5B]" />
                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#8A9C5B]">
                          Program {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="edupro-serif text-3xl leading-tight text-[#173D32] transition-colors duration-300 group-hover:text-[#718747] sm:text-4xl">
                        {item.title || item.name}
                      </h3>

                      {item.description && (
                        <p className="mt-4 max-w-md text-sm leading-7 text-[#777D70]">
                          {item.description}
                        </p>
                      )}

                      {item.buttonText && (
                        <a
                          href={item.buttonHref || "#contact"}
                          className="mt-6 inline-flex items-center gap-3 border-b border-[#173D32]/30 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#173D32] transition hover:border-[#8A9C5B] hover:text-[#718747]"
                        >
                          {item.buttonText}
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {programItems.length === 0 && (
              <div className="mt-12 border border-dashed border-[#173D32]/20 px-6 py-12 text-center">
                <BookOpen size={30} strokeWidth={1.2} className="mx-auto text-[#8A9C5B]" />
                <p className="mt-4 text-sm text-[#777D70]">
                  Program information will appear here.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonialItems.length > 0 && (
        <section
          style={getSectionStyle("testimonials")}
          className="relative overflow-hidden bg-[#173D32] py-24 text-[#F5F3EA] lg:py-32"
        >
          <div className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-16 -top-24 h-[22rem] w-[22rem] rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div className="relative">
                {testimonials.eyebrow && (
                  <div className="mb-6 flex items-center gap-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C5D88A]">
                      {testimonials.eyebrow}
                    </span>
                    <span className="h-px w-10 bg-[#C5D88A]/60" />
                  </div>
                )}

                {testimonials.heading && (
                  <h2 className="edupro-serif max-w-lg text-5xl leading-[1.06] sm:text-6xl lg:text-7xl">
                    {testimonials.heading}
                    <span className="text-[#C5D88A]">.</span>
                  </h2>
                )}

                <p className="mt-8 max-w-xs text-sm leading-7 text-white/55">
                  Voices and experiences shared by the people in our learning community.
                </p>

                <div className="mt-12 hidden items-center gap-3 lg:flex">
                  <span className="h-2 w-2 rounded-full bg-[#C5D88A]" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">
                    Shared experiences
                  </span>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {testimonialItems.map((item, index) => (
                  <article
                    key={item.id || index}
                    className={`group flex min-h-[270px] flex-col justify-between border border-white/15 p-7 transition-colors duration-300 hover:bg-white/[0.07] sm:p-8 ${
                      index === 0 ? "bg-[#F5F3EA] text-[#173D32] sm:col-span-2 sm:min-h-[310px]" : "bg-white/[0.025]"
                    }`}
                  >
                    <div>
                      <div className="mb-8 flex items-start justify-between">
                        <Quote
                          size={index === 0 ? 34 : 27}
                          strokeWidth={1.2}
                          className={index === 0 ? "text-[#8A9C5B]" : "text-[#C5D88A]"}
                        />
                        <span className={`text-[10px] font-bold tracking-[0.18em] ${
                          index === 0 ? "text-[#8A9C5B]" : "text-white/35"
                        }`}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {item.message && (
                        <p className={`edupro-serif leading-snug ${
                          index === 0 ? "max-w-2xl text-3xl sm:text-4xl lg:text-5xl" : "text-2xl"
                        }`}>
                          “{item.message}”
                        </p>
                      )}
                    </div>

                    <div className={`mt-9 flex items-end justify-between border-t pt-5 ${
                      index === 0 ? "border-[#173D32]/15" : "border-white/15"
                    }`}>
                      <div>
                        <p className="text-sm font-bold">
                          {item.name || item.author || ""}
                        </p>
                        {item.role && (
                          <p className={`mt-1 text-xs ${
                            index === 0 ? "text-[#718747]" : "text-[#C5D88A]"
                          }`}>
                            {item.role}
                          </p>
                        )}
                      </div>
                      <ArrowUpRight
                        size={18}
                        className={`transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                          index === 0 ? "text-[#8A9C5B]" : "text-white/45"
                        }`}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {(cta.heading || cta.description || cta.buttonText) && (
        <section
          id="contact"
          style={getSectionStyle("cta")}
          className="relative isolate overflow-hidden bg-[#C5D88A] py-24 lg:py-32"
        >
          <div className="pointer-events-none absolute -right-24 -top-28 h-[28rem] w-[28rem] rounded-full border border-[#173D32]/15" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-[18rem] w-[18rem] rounded-full border border-[#173D32]/15" />
          <div className="pointer-events-none absolute -bottom-36 -left-28 h-[26rem] w-[26rem] rounded-full bg-[#D8E4AE]/70" />

          <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-6 lg:grid-cols-[1fr_auto] lg:gap-20 lg:px-12">
            <div className="max-w-4xl">
              <div className="mb-7 flex items-center gap-4">
                <span className="h-2 w-2 rounded-full bg-[#173D32]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#52665A]">
                  Take the next step
                </span>
              </div>

              {cta.heading && (
                <h2 className="edupro-serif text-5xl leading-[1.02] text-[#173D32] sm:text-6xl lg:text-7xl">
                  {cta.heading}
                  <span className="text-[#718747]">.</span>
                </h2>
              )}

              {cta.description && (
                <p className="mt-7 max-w-2xl text-sm leading-8 text-[#52665A] sm:text-base">
                  {cta.description}
                </p>
              )}
            </div>

            {cta.buttonText && (
              <div className="lg:justify-self-end">
                <a
                  href={cta.buttonHref || "#contact"}
                  className="group inline-flex min-w-[190px] items-center justify-between gap-8 bg-[#173D32] px-7 py-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#102C25]"
                >
                  {cta.buttonText}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C5D88A] text-[#173D32] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              </div>
            )}
          </div>

          <div className="relative mx-auto mt-16 max-w-[1440px] border-t border-[#173D32]/20 px-6 pt-5 lg:mt-20 lg:px-12">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#52665A]">
              EduPro · Learning starts with a step
            </p>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer
        style={getSectionStyle("footer")}
        className="bg-[#102C25] text-[#F5F3EA]"
      >
        <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-16 lg:px-12 lg:pb-12 lg:pt-20">
          <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.35fr_0.7fr_0.95fr] lg:gap-20 lg:pb-16">
            <div>
              <a href="#home" className="inline-flex items-center gap-3">
                {config.logo ? (
                  <img
                    src={config.logo}
                    alt={`${siteName} logo`}
                    className="h-10 w-10 object-contain"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C5D88A] text-[#173D32]">
                    <GraduationCap size={22} />
                  </div>
                )}

                <span className="text-xl font-bold tracking-tight">{siteName}</span>
              </a>

              {footer.description && (
                <p className="mt-6 max-w-sm text-sm leading-8 text-white/55">
                  {footer.description}
                </p>
              )}

              <a
                href="#home"
                className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C5D88A] transition hover:text-white"
              >
                Back to top
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5D88A]">
                Explore
              </h3>

              {quickLinks.length > 0 && (
                <ul className="mt-7 space-y-4">
                  {quickLinks.map((item, index) => (
                    <li key={index}>
                      <a
                        href={item.href || "#"}
                        className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:translate-x-1 hover:text-white"
                      >
                        {item.label || item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5D88A]">
                Get in touch
              </h3>

              <div className="mt-7 space-y-5 text-sm text-white/60">
                {footer.address && (
                  <p className="max-w-xs leading-7">{footer.address}</p>
                )}

                {footer.email && (
                  <a
                    href={`mailto:${footer.email}`}
                    className="inline-block border-b border-white/25 pb-1 transition hover:border-[#C5D88A] hover:text-white"
                  >
                    {footer.email}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/40">
              {footer.copyright || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
            </p>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">
              Education · Growth · Opportunity
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
