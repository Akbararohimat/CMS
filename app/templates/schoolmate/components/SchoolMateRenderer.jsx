"use client";

import "../schoolmate.css";

import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  GraduationCap,
  Menu,
  Palette,
  Search,
  Sun,
  Users,
  X,
} from "lucide-react";

const iconMap = {
  sun: Sun,
  book: BookOpen,
  compass: Compass,
  graduation: GraduationCap,
  search: Search,
  palette: Palette,
  users: Users,
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <div
      className={`sm-reveal ${className}`}
      style={{ "--sm-delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}) {
  return (
    <div className={`sm-section-heading ${light ? "is-light" : ""}`}>
      <span className="sm-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

/* HEADER */

function Header({ config }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = config.header || {};

  return (
    <header className="sm-header">
      <a className="sm-brand" href="#top" aria-label="SchoolMate home">
        <span className="sm-brand-mark">
          <span />
          <span />
          <span />
          <span />
        </span>

        <span>{header.logoText || config.siteName}</span>
      </a>

      <nav className={`sm-nav ${menuOpen ? "is-open" : ""}`}>
        {header.navigation?.map((item, index) => (
          <a
            key={`${item.label}-${index}`}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}

        {header.buttonLabel && (
          <a
            className="sm-nav-cta"
            href={header.buttonHref || "#admissions"}
            onClick={() => setMenuOpen(false)}
          >
            {header.buttonLabel}
            <ArrowUpRight size={16} />
          </a>
        )}
      </nav>

      <button
        className="sm-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((value) => !value)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

/* HERO */

function Hero({ config }) {
  const hero = config.hero || {};

  return (
    <section className="sm-hero" id="top">
      <div className="sm-hero-copy">
        <Reveal>
          <span className="sm-eyebrow">
            <span className="sm-eyebrow-dot" />
            {hero.eyebrow}
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1>
            {(hero.title || "").split(" ").map((word, index) => (
              <span
                className={index % 3 === 1 ? "sm-word-highlight" : ""}
                key={`${word}-${index}`}
              >
                {word}{" "}
              </span>
            ))}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="sm-hero-description">
            {hero.description}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="sm-hero-actions">
            {hero.primaryButton && (
              <a
                className="sm-button sm-button-blue"
                href={hero.primaryHref || "#our-school"}
              >
                {hero.primaryButton}
                <ArrowUpRight size={18} />
              </a>
            )}

            {hero.secondaryButton && (
              <a
                className="sm-text-link"
                href={hero.secondaryHref || "#learning"}
              >
                {hero.secondaryButton}
                <ArrowDownRight size={18} />
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={400}>
          {hero.statLabel && (
            <div className="sm-hero-note">
              <span className="sm-note-spark">✳</span>
              <span>{hero.statLabel}</span>
            </div>
          )}
        </Reveal>
      </div>

      <div className="sm-hero-visual">
        <div className="sm-hero-image-wrap">
          {hero.image && (
            <img
              src={hero.image}
              alt={hero.imageAlt || ""}
            />
          )}

          {hero.imageLabel && (
            <div className="sm-image-sticker">
              <span>✳</span>
              <span>{hero.imageLabel}</span>
            </div>
          )}
        </div>

        {hero.floatingNote && (
          <div className="sm-floating-note">
            <span className="sm-floating-icon">✦</span>
            <span>{hero.floatingNote}</span>
          </div>
        )}

        <div className="sm-hero-sun" aria-hidden="true">
          ✳
        </div>

        <div className="sm-hero-doodle" aria-hidden="true">
          〰
        </div>
      </div>
    </section>
  );
}

/* LEARNING JOURNEY */

function LearningJourney({ config }) {
  const section = config.learningJourney || {};

  return (
    <section className="sm-journey sm-section" id="our-school">
      <div className="sm-container">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="sm-journey-grid">
          {section.levels?.map((level, index) => {
            const Icon = iconMap[level.icon] || BookOpen;

            return (
              <Reveal key={`${level.number}-${index}`} delay={index * 100}>
                <article className={`sm-level-card sm-${level.color}`}>
                  <div className="sm-level-top">
                    <span className="sm-level-number">
                      {level.number}
                    </span>

                    <span className="sm-level-icon">
                      <Icon size={25} />
                    </span>
                  </div>

                  <span className="sm-level-age">
                    {level.age}
                  </span>

                  <h3>{level.name}</h3>
                  <p>{level.description}</p>

                  <span className="sm-level-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* SCHOOL INTRO */

function SchoolIntro({ config }) {
  const section = config.school || {};

  return (
    <section className="sm-school sm-section">
      <div className="sm-container sm-school-grid">
        <Reveal className="sm-school-visual">
          <div className="sm-school-image">
            {section.image && (
              <img
                src={section.image}
                alt={section.imageAlt || ""}
              />
            )}
          </div>

          <div className="sm-school-sticker">
            LEARN
            <br />
            GROW
            <br />
            SHINE ✳
          </div>
        </Reveal>

        <div className="sm-school-content">
          <Reveal>
            <SectionHeading
              eyebrow={section.eyebrow}
              title={section.title}
              description={section.description}
            />
          </Reveal>

          <div className="sm-feature-list">
            {section.features?.map((feature, index) => (
              <Reveal
                key={`${feature.title}-${index}`}
                delay={index * 100}
              >
                <article className="sm-feature">
                  <span className="sm-feature-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* LEARNING */

function Learning({ config }) {
  const section = config.learning || {};

  return (
    <section className="sm-learning sm-section" id="learning">
      <div className="sm-container">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="sm-learning-grid">
          {section.cards?.map((card, index) => {
            const Icon = iconMap[card.icon] || BookOpen;

            return (
              <Reveal key={`${card.number}-${index}`} delay={index * 130}>
                <article className={`sm-learning-card sm-${card.color}`}>
                  <div className="sm-learning-card-top">
                    <span>{card.number}</span>
                    <Icon size={32} />
                  </div>

                  <h3>{card.title}</h3>
                  <p>{card.description}</p>

                  <span className="sm-learning-decoration">
                    ✳
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* STUDENT LIFE */

function StudentLife({ config }) {
  const section = config.studentLife || {};
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = section.categories || [];
  const items = section.items || [];

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;

    return items.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory, items]);

  useEffect(() => {
    if (
      activeCategory !== "All" &&
      !categories.includes(activeCategory)
    ) {
      setActiveCategory("All");
    }
  }, [activeCategory, categories]);

  return (
    <section className="sm-life sm-section" id="student-life">
      <div className="sm-container">
        <div className="sm-life-heading-row">
          <SectionHeading
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.description}
          />

          <div
            className="sm-filter-list"
            aria-label="Filter student activities"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "is-active" : ""
                }
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="sm-life-grid">
          {filteredItems.map((item, index) => (
            <Reveal
              key={`${item.title}-${index}`}
              delay={index * 90}
            >
              <article className="sm-life-card">
                <div className="sm-life-image">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.imageAlt || item.title}
                    />
                  )}

                  <span>{item.category}</span>
                </div>

                <div className="sm-life-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="sm-empty">
            No activities in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}

/* STUDENT WORKS */

function StudentWorks({ config }) {
  const section = config.studentWorks || {};

  return (
    <section className="sm-works sm-section">
      <div className="sm-container">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="sm-works-grid">
          {section.items?.map((item, index) => (
            <Reveal
              key={`${item.title}-${index}`}
              delay={index * 110}
            >
              <article className={`sm-work-card sm-work-${index + 1}`}>
                <div className="sm-work-image">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                    />
                  )}

                  <span className="sm-work-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="sm-work-copy">
                  <span>{item.type}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* PARENT CORNER */

function ParentCorner({ config }) {
  const section = config.parents || {};

  return (
    <section className="sm-parents sm-section" id="parents">
      <div className="sm-container">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="sm-parent-links">
          {section.links?.map((link, index) => (
            <a
              className="sm-parent-link"
              href={link.href}
              key={`${link.title}-${index}`}
            >
              <span className="sm-parent-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="sm-parent-copy">
                <strong>{link.title}</strong>
                <small>{link.description}</small>
              </span>

              <ArrowUpRight size={22} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ADMISSIONS */

function Admissions({ config }) {
  const section = config.admissions || {};

  return (
    <section className="sm-admissions" id="admissions">
      <div
        className="sm-admissions-shape sm-shape-one"
        aria-hidden="true"
      >
        ✳
      </div>

      <div
        className="sm-admissions-shape sm-shape-two"
        aria-hidden="true"
      >
        ✦
      </div>

      <div className="sm-container sm-admissions-content">
        <Reveal>
          <span className="sm-eyebrow">
            {section.eyebrow}
          </span>

          <h2>{section.title}</h2>
          <p>{section.description}</p>

          {section.buttonLabel && (
            <a
              className="sm-button sm-button-yellow"
              href={section.buttonHref || "#contact"}
            >
              {section.buttonLabel}
              <ArrowUpRight size={18} />
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* FOOTER */

function Footer({ config }) {
  const footer = config.footer || {};

  return (
    <footer className="sm-footer" id="contact">
      <div className="sm-container">
        <div className="sm-footer-main">
          <div className="sm-footer-brand">
            <a className="sm-brand sm-brand-footer" href="#top">
              <span className="sm-brand-mark">
                <span />
                <span />
                <span />
                <span />
              </span>

              <span>{config.siteName}</span>
            </a>

            <p>{footer.description}</p>
          </div>

          <div className="sm-footer-nav">
            <h3>Explore</h3>

            {footer.links?.map((link, index) => (
              <a
                href={link.href}
                key={`${link.label}-${index}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="sm-footer-contact">
            <h3>Say hello</h3>

            {footer.email && (
              <a href={`mailto:${footer.email}`}>
                {footer.email}
              </a>
            )}

            {footer.phone && (
              <a href={`tel:${footer.phone}`}>
                {footer.phone}
              </a>
            )}

            {footer.address && <p>{footer.address}</p>}
          </div>
        </div>

        <div className="sm-footer-bottom">
          <span>{footer.copyright}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

/* SECTION REGISTRY */

const sectionDefinitions = [
  { id: "header", Component: Header },
  { id: "hero", Component: Hero },
  { id: "learningJourney", Component: LearningJourney },
  { id: "school", Component: SchoolIntro },
  { id: "learning", Component: Learning },
  { id: "studentLife", Component: StudentLife },
  { id: "studentWorks", Component: StudentWorks },
  { id: "parents", Component: ParentCorner },
  { id: "admissions", Component: Admissions },
  { id: "footer", Component: Footer },
];

/* MAIN RENDERER */

export default function SchoolMateRenderer({ config }) {
  const mainRef = useRef(null);

  const orderedSections = useMemo(() => {
    const settings = Array.isArray(config?.editorSections)
      ? config.editorSections
      : [];

    const settingsMap = new Map(
      settings.map((item, index) => [
        item.id || item.key,
        {
          ...item,
          order:
            typeof item.order === "number"
              ? item.order
              : index,
        },
      ])
    );

    return sectionDefinitions
      .map((section, index) => {
        const setting = settingsMap.get(section.id);

        return {
          ...section,
          visible: setting?.visible !== false,
          order:
            typeof setting?.order === "number"
              ? setting.order
              : index,
        };
      })
      .filter((section) => section.visible)
      .sort((a, b) => a.order - b.order);
  }, [config?.editorSections]);

  useEffect(() => {
    const root = mainRef.current;

    if (!root) return;

    const elements = root.querySelectorAll(".sm-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [orderedSections]);

  if (!config) return null;

  const identity = config.identity || {};

  const themeStyles = {
    "--sm-blue": identity.primary || "#2449D8",
    "--sm-coral": identity.secondary || "#FF705D",
    "--sm-yellow": identity.accent || "#FFD84D",
    "--sm-ink": identity.ink || "#17213D",
    "--sm-paper": identity.paper || "#FFFDF7",
    "--sm-muted": identity.muted || "#69738B",
  };

  return (
    <main
      ref={mainRef}
      className="schoolmate"
      style={themeStyles}
    >
      {orderedSections.map((section) => {
        const Component = section.Component;

        return (
          <Fragment key={section.id}>
            <Component config={config} />
          </Fragment>
        );
      })}
    </main>
  );
}