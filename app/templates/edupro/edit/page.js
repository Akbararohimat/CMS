"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Eye,
  GraduationCap,
  Globe,
  Menu,
  Plus,
  Trash2,
  Image as ImageIcon,
  Palette,
  BookOpen,
  Users,
  Megaphone,
  LayoutTemplate,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import {
  getSiteConfig,
  saveSiteConfig,
} from "../../../../lib/site-config";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#315E4B] focus:ring-2 focus:ring-[#315E4B]/10";

const labelClass = "mb-2 block text-sm font-medium text-slate-700";

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EDF2E9] text-[#315E4B]">
        <Icon size={19} />
      </div>

      <div>
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function EditorSection({ icon, title, description, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  const Icon = icon;

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-50"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EDF2E9] text-[#315E4B]">
            <Icon size={19} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">{title}</h2>
            <p className="mt-1 text-xs text-slate-500">{description}</p>
          </div>
        </div>

        {open ? (
          <ChevronUp size={18} className="text-slate-400" />
        ) : (
          <ChevronDown size={18} className="text-slate-400" />
        )}
      </button>

      {open && (
        <div className="border-t border-slate-100 p-5">
          {children}
        </div>
      )}
    </section>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <input
        type={type}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <textarea
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`${inputClass} resize-y`}
      />
    </div>
  );
}

function ImageField({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>

      <div className="flex items-center gap-2">
        <ImageIcon size={17} className="shrink-0 text-slate-400" />
        <input
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder || "https://example.com/image.jpg"}
          className={inputClass}
        />
      </div>

      {value && (
        <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
          <img
            src={value}
            alt={`${label} preview`}
            className="max-h-48 w-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}
    </div>
  );
}

function ColorField({ label, value, onChange }) {
  const color = /^#[0-9A-Fa-f]{6}$/.test(value || "")
    ? value
    : "#ffffff";

  return (
    <div>
      <label className={labelClass}>{label}</label>

      <div className="flex items-center gap-3">
        <input
          type="color"
          value={color}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-14 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
        />

        <input
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          className={inputClass}
          placeholder="#FFFFFF"
        />
      </div>
    </div>
  );
}

function ItemCard({ title, index, onRemove, children }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-700">
          {title} {index + 1}
        </p>

        <button
          type="button"
          onClick={onRemove}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
        >
          <Trash2 size={14} />
          Remove
        </button>
      </div>

      {children}
    </div>
  );
}

export default function EduProEditorPage() {
  const [config, setConfig] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const savedConfig = getSiteConfig();

    if (!savedConfig) return;

    setConfig({
      ...savedConfig,
      header: {
        ...savedConfig.header,
        navigation: savedConfig.header?.navigation || [],
      },
      hero: {
        ...savedConfig.hero,
        primaryButton: {
          ...savedConfig.hero?.primaryButton,
        },
        secondaryButton: {
          ...savedConfig.hero?.secondaryButton,
        },
      },
      about: { ...savedConfig.about },
      programs: {
        ...savedConfig.programs,
        items: savedConfig.programs?.items || [],
      },
      testimonials: {
        ...savedConfig.testimonials,
        items: savedConfig.testimonials?.items || [],
      },
      cta: { ...savedConfig.cta },
      footer: {
        ...savedConfig.footer,
        quickLinks: savedConfig.footer?.quickLinks || [],
      },
    });
  }, []);

  function updateConfig(field, value) {
    setConfig((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateSection(section, field, value) {
    setConfig((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
  }

  function updateNestedSection(section, parent, field, value) {
    setConfig((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [parent]: {
          ...current[section]?.[parent],
          [field]: value,
        },
      },
    }));
  }

  function updateArrayItem(section, arrayName, index, field, value) {
    setConfig((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [arrayName]: (current[section]?.[arrayName] || []).map(
          (item, itemIndex) =>
            itemIndex === index
              ? { ...item, [field]: value }
              : item
        ),
      },
    }));
  }

  function addArrayItem(section, arrayName, item) {
    setConfig((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [arrayName]: [
          ...(current[section]?.[arrayName] || []),
          item,
        ],
      },
    }));
  }

  function removeArrayItem(section, arrayName, index) {
    setConfig((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [arrayName]: (current[section]?.[arrayName] || []).filter(
          (_, itemIndex) => itemIndex !== index
        ),
      },
    }));
  }

  function handleSave() {
    if (!config || saving) return;

    setSaving(true);

    try {
      saveSiteConfig(config);
      window.alert("Konfigurasi EduPro berhasil disimpan.");
    } catch (error) {
      console.error("EduPro save error:", error);
      window.alert("Gagal menyimpan konfigurasi EduPro.");
    } finally {
      setSaving(false);
    }
  }

  if (!config) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F3EA]">
        <p className="text-sm text-slate-500">Loading EduPro editor...</p>
      </main>
    );
  }

  const navigation = config.header?.navigation || [];
  const programs = config.programs?.items || [];
  const testimonials = config.testimonials?.items || [];
  const quickLinks = config.footer?.quickLinks || [];

  return (
    <main className="min-h-screen bg-[#F5F3EA] px-5 py-7 lg:px-10 lg:py-9">
      <div className="mx-auto max-w-5xl space-y-6">

        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/templates"
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#315E4B]"
            >
              <ArrowLeft size={16} />
              Back to Templates
            </Link>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173D32] text-white">
                <GraduationCap size={23} />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#173D32]">
                  EduPro Website Editor
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Manage your website content and appearance.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/templates/edupro/preview"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Eye size={16} />
              Preview
            </Link>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#173D32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#102C25] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>

        {/* WEBSITE INFORMATION */}
        <EditorSection
          icon={Globe}
          title="Website Information"
          description="Configure your website identity."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Website Name"
              value={config.siteName}
              onChange={(value) => updateConfig("siteName", value)}
              placeholder="EduPro"
            />

            <Field
              label="Logo URL"
              value={config.logo}
              onChange={(value) => updateConfig("logo", value)}
              placeholder="https://example.com/logo.png"
            />
          </div>

          {config.logo && (
            <div className="mt-4 flex items-center gap-4 rounded-lg border border-slate-200 p-3">
              <img
                src={config.logo}
                alt="Website logo"
                className="h-14 w-14 rounded-lg border border-slate-200 bg-white object-contain p-2"
              />
              <div>
                <p className="text-sm font-medium text-slate-700">
                  Logo Preview
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Current website logo.
                </p>
              </div>
            </div>
          )}
        </EditorSection>

        {/* HEADER */}
        <EditorSection
          icon={Menu}
          title="Header & Navigation"
          description="Manage the website header, menu and call-to-action button."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <ColorField
              label="Header Background"
              value={config.header?.backgroundColor}
              onChange={(value) =>
                updateSection("header", "backgroundColor", value)
              }
            />

            <ColorField
              label="Header Text Color"
              value={config.header?.textColor}
              onChange={(value) =>
                updateSection("header", "textColor", value)
              }
            />
          </div>

          <div className="my-6 border-t border-slate-100" />

          <h3 className="mb-4 text-sm font-semibold text-slate-800">
            Header Button
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Button Text"
              value={config.header?.buttonText}
              onChange={(value) =>
                updateSection("header", "buttonText", value)
              }
              placeholder="Get Started"
            />

            <Field
              label="Button Link"
              value={config.header?.buttonHref}
              onChange={(value) =>
                updateSection("header", "buttonHref", value)
              }
              placeholder="#contact"
            />
          </div>

          <div className="my-6 border-t border-slate-100" />

          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-800">
              Navigation Menu
            </h3>

            <button
              type="button"
              onClick={() =>
                addArrayItem("header", "navigation", {
                  label: "New Menu",
                  href: "#contact",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#EDF2E9] px-3 py-2 text-xs font-semibold text-[#315E4B] transition hover:bg-[#DFE9D9]"
            >
              <Plus size={15} />
              Add Menu
            </button>
          </div>

          <div className="space-y-3">
            {navigation.map((item, index) => (
              <ItemCard
                key={item.id || index}
                title="Menu"
                index={index}
                onRemove={() =>
                  removeArrayItem("header", "navigation", index)
                }
              >
                <div className="grid gap-3 md:grid-cols-2">
                  <Field
                    label="Menu Label"
                    value={item.label}
                    onChange={(value) =>
                      updateArrayItem(
                        "header",
                        "navigation",
                        index,
                        "label",
                        value
                      )
                    }
                    placeholder="About"
                  />

                  <Field
                    label="Menu Link"
                    value={item.href}
                    onChange={(value) =>
                      updateArrayItem(
                        "header",
                        "navigation",
                        index,
                        "href",
                        value
                      )
                    }
                    placeholder="#about"
                  />
                </div>
              </ItemCard>
            ))}

            {navigation.length === 0 && (
              <p className="rounded-lg border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">
                No navigation menu yet.
              </p>
            )}
          </div>
        </EditorSection>

        {/* HERO */}
        <EditorSection
          icon={LayoutTemplate}
          title="Hero Section"
          description="Customize the main introduction at the top of your website."
        >
          <div className="space-y-5">
            <Field
              label="Badge Text"
              value={config.hero?.badgeText}
              onChange={(value) =>
                updateSection("hero", "badgeText", value)
              }
              placeholder="Welcome to EduPro"
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Main Heading"
                value={config.hero?.heading}
                onChange={(value) =>
                  updateSection("hero", "heading", value)
                }
                placeholder="Shape Your"
              />

              <Field
                label="Highlighted Heading"
                value={config.hero?.highlightText}
                onChange={(value) =>
                  updateSection("hero", "highlightText", value)
                }
                placeholder="Future."
              />
            </div>

            <TextAreaField
              label="Description"
              value={config.hero?.description}
              onChange={(value) =>
                updateSection("hero", "description", value)
              }
              placeholder="Write your hero description..."
            />

            <ImageField
              label="Background Image URL"
              value={config.hero?.backgroundImage}
              onChange={(value) =>
                updateSection("hero", "backgroundImage", value)
              }
            />

            <div className="border-t border-slate-100 pt-5">
              <h3 className="mb-4 text-sm font-semibold text-slate-800">
                Primary Button
              </h3>

              <div className="grid gap-4 md:grid-cols-2">
                <Field
                  label="Button Text"
                  value={config.hero?.primaryButton?.text}
                  onChange={(value) =>
                    updateNestedSection(
                      "hero",
                      "primaryButton",
                      "text",
                      value
                    )
                  }
                  placeholder="Explore Programs"
                />

                <Field
                  label="Button Link"
                  value={config.hero?.primaryButton?.href}
                  onChange={(value) =>
                    updateNestedSection(
                      "hero",
                      "primaryButton",
                      "href",
                      value
                    )
                  }
                  placeholder="#programs"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <h3 className="mb-4 text-sm font-semibold text-slate-800">
                Secondary Button
              </h3>

              <div className="grid gap-4 md:grid-cols-2">
                <Field
                  label="Button Text"
                  value={config.hero?.secondaryButton?.text}
                  onChange={(value) =>
                    updateNestedSection(
                      "hero",
                      "secondaryButton",
                      "text",
                      value
                    )
                  }
                  placeholder="Learn More"
                />

                <Field
                  label="Button Link"
                  value={config.hero?.secondaryButton?.href}
                  onChange={(value) =>
                    updateNestedSection(
                      "hero",
                      "secondaryButton",
                      "href",
                      value
                    )
                  }
                  placeholder="#about"
                />
              </div>
            </div>
          </div>
        </EditorSection>

        {/* ABOUT */}
        <EditorSection
          icon={BookOpen}
          title="About Section"
          description="Edit your education institution introduction."
        >
          <div className="space-y-5">
            <Field
              label="Eyebrow Text"
              value={config.about?.eyebrow}
              onChange={(value) =>
                updateSection("about", "eyebrow", value)
              }
              placeholder="ABOUT US"
            />

            <Field
              label="Heading"
              value={config.about?.heading}
              onChange={(value) =>
                updateSection("about", "heading", value)
              }
              placeholder="Education for Everyone"
            />

            <TextAreaField
              label="Description"
              value={config.about?.description}
              onChange={(value) =>
                updateSection("about", "description", value)
              }
              placeholder="Write about your institution..."
            />

            <ImageField
              label="About Image URL"
              value={config.about?.image}
              onChange={(value) =>
                updateSection("about", "image", value)
              }
            />

            <div className="grid gap-5 border-t border-slate-100 pt-5 md:grid-cols-2">
              <Field
                label="Button Text"
                value={config.about?.buttonText}
                onChange={(value) =>
                  updateSection("about", "buttonText", value)
                }
                placeholder="Learn More"
              />

              <Field
                label="Button Link"
                value={config.about?.buttonHref}
                onChange={(value) =>
                  updateSection("about", "buttonHref", value)
                }
                placeholder="#programs"
              />
            </div>
          </div>
        </EditorSection>

        {/* PROGRAMS */}
        <EditorSection
          icon={GraduationCap}
          title="Programs Section"
          description="Manage the programs displayed on your website."
        >
          <div className="space-y-5">
            <Field
              label="Eyebrow Text"
              value={config.programs?.eyebrow}
              onChange={(value) =>
                updateSection("programs", "eyebrow", value)
              }
              placeholder="OUR PROGRAMS"
            />

            <Field
              label="Section Heading"
              value={config.programs?.heading}
              onChange={(value) =>
                updateSection("programs", "heading", value)
              }
              placeholder="Explore Our Programs"
            />

            <TextAreaField
              label="Section Description"
              value={config.programs?.description}
              onChange={(value) =>
                updateSection("programs", "description", value)
              }
              placeholder="Describe the programs..."
              rows={3}
            />

            <div className="border-t border-slate-100 pt-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Program Items
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Add the programs you want to display.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addArrayItem("programs", "items", {
                      id: `program-${Date.now()}`,
                      title: "",
                      description: "",
                      image: "",
                      buttonText: "Learn More",
                      buttonHref: "#contact",
                    })
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#EDF2E9] px-3 py-2 text-xs font-semibold text-[#315E4B] transition hover:bg-[#DFE9D9]"
                >
                  <Plus size={15} />
                  Add Program
                </button>
              </div>

              <div className="space-y-4">
                {programs.map((item, index) => (
                  <ItemCard
                    key={item.id || index}
                    title="Program"
                    index={index}
                    onRemove={() =>
                      removeArrayItem("programs", "items", index)
                    }
                  >
                    <div className="space-y-4">
                      <Field
                        label="Program Title"
                        value={item.title || item.name}
                        onChange={(value) =>
                          updateArrayItem(
                            "programs",
                            "items",
                            index,
                            "title",
                            value
                          )
                        }
                        placeholder="Program name"
                      />

                      <TextAreaField
                        label="Description"
                        value={item.description}
                        onChange={(value) =>
                          updateArrayItem(
                            "programs",
                            "items",
                            index,
                            "description",
                            value
                          )
                        }
                        placeholder="Describe this program..."
                        rows={3}
                      />

                      <ImageField
                        label="Program Image URL"
                        value={item.image}
                        onChange={(value) =>
                          updateArrayItem(
                            "programs",
                            "items",
                            index,
                            "image",
                            value
                          )
                        }
                      />

                      <div className="grid gap-4 md:grid-cols-2">
                        <Field
                          label="Button Text"
                          value={item.buttonText}
                          onChange={(value) =>
                            updateArrayItem(
                              "programs",
                              "items",
                              index,
                              "buttonText",
                              value
                            )
                          }
                          placeholder="Learn More"
                        />

                        <Field
                          label="Button Link"
                          value={item.buttonHref}
                          onChange={(value) =>
                            updateArrayItem(
                              "programs",
                              "items",
                              index,
                              "buttonHref",
                              value
                            )
                          }
                          placeholder="#contact"
                        />
                      </div>
                    </div>
                  </ItemCard>
                ))}

                {programs.length === 0 && (
                  <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
                    No programs added yet. Use Add Program to create your
                    first program.
                  </p>
                )}
              </div>
            </div>
          </div>
        </EditorSection>

        {/* TESTIMONIALS */}
        <EditorSection
          icon={Users}
          title="Testimonials Section"
          description="Manage the feedback displayed in your website."
        >
          <div className="space-y-5">
            <Field
              label="Eyebrow Text"
              value={config.testimonials?.eyebrow}
              onChange={(value) =>
                updateSection("testimonials", "eyebrow", value)
              }
              placeholder="TESTIMONIALS"
            />

            <Field
              label="Section Heading"
              value={config.testimonials?.heading}
              onChange={(value) =>
                updateSection("testimonials", "heading", value)
              }
              placeholder="What Students Say"
            />

            <div className="border-t border-slate-100 pt-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Testimonial Items
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Add feedback that you have permission to publish.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addArrayItem("testimonials", "items", {
                      id: `testimonial-${Date.now()}`,
                      message: "",
                      name: "",
                      role: "",
                    })
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#EDF2E9] px-3 py-2 text-xs font-semibold text-[#315E4B] transition hover:bg-[#DFE9D9]"
                >
                  <Plus size={15} />
                  Add Testimonial
                </button>
              </div>

              <div className="space-y-4">
                {testimonials.map((item, index) => (
                  <ItemCard
                    key={item.id || index}
                    title="Testimonial"
                    index={index}
                    onRemove={() =>
                      removeArrayItem("testimonials", "items", index)
                    }
                  >
                    <div className="space-y-4">
                      <TextAreaField
                        label="Message"
                        value={item.message}
                        onChange={(value) =>
                          updateArrayItem(
                            "testimonials",
                            "items",
                            index,
                            "message",
                            value
                          )
                        }
                        placeholder="Write the testimonial..."
                        rows={3}
                      />

                      <div className="grid gap-4 md:grid-cols-2">
                        <Field
                          label="Name"
                          value={item.name || item.author}
                          onChange={(value) =>
                            updateArrayItem(
                              "testimonials",
                              "items",
                              index,
                              "name",
                              value
                            )
                          }
                          placeholder="Person's name"
                        />

                        <Field
                          label="Role"
                          value={item.role}
                          onChange={(value) =>
                            updateArrayItem(
                              "testimonials",
                              "items",
                              index,
                              "role",
                              value
                            )
                          }
                          placeholder="Student / Parent / Alumni"
                        />
                      </div>
                    </div>
                  </ItemCard>
                ))}

                {testimonials.length === 0 && (
                  <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
                    No testimonials added. The section will not appear in
                    the website preview until an item is added.
                  </p>
                )}
              </div>
            </div>
          </div>
        </EditorSection>

        {/* CTA */}
        <EditorSection
          icon={Megaphone}
          title="Call to Action Section"
          description="Customize the closing invitation on your website."
        >
          <div className="space-y-5">
            <Field
              label="Heading"
              value={config.cta?.heading}
              onChange={(value) =>
                updateSection("cta", "heading", value)
              }
              placeholder="Start Your Journey Today"
            />

            <TextAreaField
              label="Description"
              value={config.cta?.description}
              onChange={(value) =>
                updateSection("cta", "description", value)
              }
              placeholder="Write your call to action description..."
            />

            <div className="grid gap-5 border-t border-slate-100 pt-5 md:grid-cols-2">
              <Field
                label="Button Text"
                value={config.cta?.buttonText}
                onChange={(value) =>
                  updateSection("cta", "buttonText", value)
                }
                placeholder="Get Started"
              />

              <Field
                label="Button Link"
                value={config.cta?.buttonHref}
                onChange={(value) =>
                  updateSection("cta", "buttonHref", value)
                }
                placeholder="#contact"
              />
            </div>
          </div>
        </EditorSection>

        {/* FOOTER */}
        <EditorSection
          icon={Globe}
          title="Footer Section"
          description="Manage your website footer and contact information."
        >
          <div className="space-y-5">
            <TextAreaField
              label="Footer Description"
              value={config.footer?.description}
              onChange={(value) =>
                updateSection("footer", "description", value)
              }
              placeholder="Write a short description..."
              rows={3}
            />

            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Address"
                value={config.footer?.address}
                onChange={(value) =>
                  updateSection("footer", "address", value)
                }
                placeholder="Your institution address"
              />

              <Field
                label="Email"
                value={config.footer?.email}
                onChange={(value) =>
                  updateSection("footer", "email", value)
                }
                placeholder="info@example.com"
              />
            </div>

            <Field
              label="Copyright Text"
              value={config.footer?.copyright}
              onChange={(value) =>
                updateSection("footer", "copyright", value)
              }
              placeholder="© 2026 EduPro. All rights reserved."
            />

            <div className="border-t border-slate-100 pt-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Quick Links
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Manage the links displayed in your footer.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addArrayItem("footer", "quickLinks", {
                      label: "New Link",
                      href: "#",
                    })
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#EDF2E9] px-3 py-2 text-xs font-semibold text-[#315E4B] transition hover:bg-[#DFE9D9]"
                >
                  <Plus size={15} />
                  Add Link
                </button>
              </div>

              <div className="space-y-3">
                {quickLinks.map((item, index) => (
                  <ItemCard
                    key={item.id || index}
                    title="Footer Link"
                    index={index}
                    onRemove={() =>
                      removeArrayItem("footer", "quickLinks", index)
                    }
                  >
                    <div className="grid gap-3 md:grid-cols-2">
                      <Field
                        label="Link Label"
                        value={item.label}
                        onChange={(value) =>
                          updateArrayItem(
                            "footer",
                            "quickLinks",
                            index,
                            "label",
                            value
                          )
                        }
                        placeholder="About Us"
                      />

                      <Field
                        label="Link URL"
                        value={item.href}
                        onChange={(value) =>
                          updateArrayItem(
                            "footer",
                            "quickLinks",
                            index,
                            "href",
                            value
                          )
                        }
                        placeholder="#about"
                      />
                    </div>
                  </ItemCard>
                ))}

                {quickLinks.length === 0 && (
                  <p className="rounded-lg border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">
                    No footer links added yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        </EditorSection>

        {/* BOTTOM ACTIONS */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-8">
          <Link
            href="/templates"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </Link>

          <div className="flex gap-2">
            <Link
              href="/templates/edupro/preview"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Eye size={16} />
              Preview
            </Link>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#173D32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#102C25] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
