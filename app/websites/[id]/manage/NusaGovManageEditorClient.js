"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Eye,
  Menu,
  LayoutDashboard,
  Palette,
  Images,
  Newspaper,
  CalendarDays,
  FileText,
  MessageSquare,
  MapPin,
  PanelBottom,
  ChevronUp,
  ChevronDown,
  Plus,
  Trash2,
  LoaderCircle,
  AlertCircle,
  Check,
  ShieldCheck,
  Building2,
  Megaphone,
  Landmark,
  Users,
  ClipboardList,
} from "lucide-react";

import WebsiteMediaPicker from "./WebsiteMediaPicker";
import NusaGovRenderer from "../../../templates/nusagov/components/NusaGovRenderer";

const sectionDefinitions = [
  { id: "header", label: "Header & Navigation", icon: Menu },
  { id: "hero", label: "Hero", icon: LayoutDashboard },
  { id: "leadership", label: "Leadership", icon: Users },
  { id: "profile", label: "Institution Profile", icon: Landmark },
  { id: "services", label: "Public Services", icon: Building2 },
  { id: "news", label: "News", icon: Newspaper },
  { id: "announcements", label: "Announcements", icon: Megaphone },
  { id: "programs", label: "Programs", icon: ClipboardList },
  { id: "information", label: "Public Information", icon: FileText },
  { id: "agenda", label: "Agenda", icon: CalendarDays },
  { id: "gallery", label: "Gallery", icon: Images },
  { id: "contact", label: "Contact", icon: MapPin },
  { id: "footer", label: "Footer", icon: PanelBottom },
];

const arrayTemplates = {
  "header.navigation": {
    label: "Menu Baru",
    href: "#",
  },

  "leadership.mission": "Misi baru",

  "profile.mission": "Misi baru",
  "profile.functions": "Fungsi baru",

  "services.items": {
    number: "05",
    icon: "file-text",
    title: "Layanan Baru",
    description: "",
    buttonText: "Lihat Detail",
    href: "#contact",
  },

  "news.items": {
    category: "Berita Instansi",
    date: "",
    title: "Berita Baru",
    description: "",
    image: "",
    href: "",
  },

  "announcements.items": {
    date: "",
    title: "Pengumuman Baru",
    description: "",
    href: "",
  },

  "programs.items": {
    number: "04",
    title: "Program Baru",
    description: "",
    image: "",
    year: "",
  },

  "information.categories": {
    id: "kategori-baru",
    title: "Kategori Informasi Baru",
    description: "",
    icon: "folder-open",
    items: [],
  },

  "information.categories.items": {
    id: "",
    title: "Dokumen Baru",
    href: "#information",
  },

  "agenda.items": {
    id: "",
    date: "",
    title: "Agenda Baru",
    description: "",
    time: "",
    location: "",
  },

  "gallery.items": {
    id: "",
    title: "Dokumentasi Baru",
    date: "",
    image: "",
  },

  "contact.socialLinks": {
    label: "Social Media",
    href: "",
  },

  "footer.linkGroups": {
    title: "Grup Link Baru",
    links: [],
  },

  "footer.linkGroups.links": {
    label: "Link Baru",
    href: "#",
  },
};

const fieldLabels = {
  siteName: "Nama Website",
  logo: "Logo Website",

  theme: "Tema Website",
  primary: "Warna Utama",
  secondary: "Warna Sekunder",
  accent: "Warna Aksen",
  background: "Warna Background",
  surface: "Warna Permukaan",
  text: "Warna Teks",
  muted: "Warna Teks Sekunder",
  border: "Warna Border",

  header: "Header",
  institutionName: "Nama Instansi",
  institutionShortName: "Nama Singkat Instansi",
  tagline: "Tagline",
  navigation: "Navigasi",
  buttonText: "Teks Tombol",
  buttonHref: "Link Tombol",

  hero: "Hero",
  eyebrow: "Eyebrow",
  welcomeLabel: "Label Sambutan",
  heading: "Judul",
  highlightText: "Teks Highlight",
  description: "Deskripsi",
  backgroundImage: "Gambar Background",
  backgroundPosition: "Posisi Gambar",
  overlayOpacity: "Opacity Overlay",
  primaryButton: "Tombol Utama",
  secondaryButton: "Tombol Sekunder",
  href: "Link",

  leadership: "Sambutan Pimpinan",
  name: "Nama Pimpinan",
  position: "Jabatan",
  photo: "Foto Pimpinan",

  profile: "Profil Instansi",
  secondaryDescription: "Deskripsi Tambahan",
  image: "Gambar",
  history: "Sejarah",
  vision: "Visi",
  mission: "Misi",
  duties: "Tugas Pokok",
  functions: "Fungsi Instansi",

  services: "Pelayanan Publik",
  items: "Daftar Item",
  number: "Nomor",
  icon: "Ikon",
  title: "Judul",
  buttonText: "Teks Tombol",

  news: "Berita",
  category: "Kategori",
  date: "Tanggal",

  announcements: "Pengumuman",

  programs: "Program dan Kegiatan",
  year: "Tahun",

  information: "Informasi Publik",
  categories: "Kategori Informasi",
  id: "ID",
  items: "Daftar Item",

  agenda: "Agenda",
  time: "Waktu",
  location: "Lokasi",

  gallery: "Galeri",
  contact: "Kontak",
  address: "Alamat",
  email: "Email",
  phone: "Telepon",
  officeHours: "Jam Pelayanan",
  mapEmbedUrl: "URL Embed Peta",
  socialLinks: "Social Media",

  footer: "Footer",
  linkGroups: "Grup Link",
  links: "Daftar Link",
  copyright: "Copyright",
};

function labelFor(key) {
  return (
    fieldLabels[key] ||
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (character) => character.toUpperCase())
  );
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function getArrayTemplate(path) {
  const normalizedPath = path
    .split(".")
    .filter((part) => !/^\d+$/.test(part))
    .join(".");

  return arrayTemplates[normalizedPath] ?? {};
}

function normalizePreviewValue(value) {
  if (Array.isArray(value)) {
    return value.map(normalizePreviewValue);
  }

  if (value && typeof value === "object") {
    if (typeof value.url === "string") {
      return value.url;
    }

    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        normalizePreviewValue(item),
      ])
    );
  }

  return value;
}

function FieldEditor({
  value,
  path,
  websiteId,
  onChange,
  onAdd,
  onRemove,
}) {
  const key = path.split(".").pop();
  const label = labelFor(key);

  const isMedia =
    ["image", "backgroundImage", "logo", "photo"].includes(key) &&
    typeof value !== "object";

  if (Array.isArray(value)) {
    return (
      <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between gap-3">
          <h4 className="text-sm font-semibold text-slate-800">
            {label}
          </h4>

          <button
            type="button"
            onClick={() => onAdd(path)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#102C62] px-3 py-2 text-xs font-semibold text-white hover:bg-[#183c7d]"
          >
            <Plus size={14} />
            Tambah
          </button>
        </div>

        {value.length === 0 && (
          <p className="text-xs text-slate-500">
            Belum ada item. Klik Tambah untuk membuat item baru.
          </p>
        )}

        {value.map((item, index) => (
          <div
            key={`${path}-${index}`}
            className="space-y-3 rounded-md border border-slate-200 bg-white p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">
                Item {index + 1}
              </span>

              <button
                type="button"
                onClick={() => onRemove(path, index)}
                className="rounded p-1.5 text-red-500 hover:bg-red-50"
                aria-label={`Hapus item ${index + 1}`}
              >
                <Trash2 size={15} />
              </button>
            </div>

            {typeof item === "object" && item !== null ? (
              <div className="space-y-3">
                {Object.entries(item).map(([childKey, childValue]) => (
                  <FieldEditor
                    key={`${path}.${index}.${childKey}`}
                    value={childValue}
                    path={`${path}.${index}.${childKey}`}
                    websiteId={websiteId}
                    onChange={onChange}
                    onAdd={onAdd}
                    onRemove={onRemove}
                  />
                ))}
              </div>
            ) : (
              <input
                value={item ?? ""}
                onChange={(event) =>
                  onChange(`${path}.${index}`, event.target.value)
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#102C62] focus:ring-2 focus:ring-blue-100"
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  if (value && typeof value === "object") {
    return (
      <div className="space-y-3 rounded-lg border border-slate-200 p-4">
        <h4 className="text-sm font-semibold text-slate-800">
          {label}
        </h4>

        {Object.entries(value).map(([childKey, childValue]) => (
          <FieldEditor
            key={`${path}.${childKey}`}
            value={childValue}
            path={`${path}.${childKey}`}
            websiteId={websiteId}
            onChange={onChange}
            onAdd={onAdd}
            onRemove={onRemove}
          />
        ))}
      </div>
    );
  }

  if (isMedia) {
    return (
      <div className="space-y-2">
        <label className="block text-xs font-medium text-slate-600">
          {label}
        </label>

        <WebsiteMediaPicker
          websiteId={websiteId}
          label={label}
          value={value ?? ""}
          onChange={(nextValue) => onChange(path, nextValue)}
          collection="nusagov"
        />
      </div>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={value}
          onChange={(event) => onChange(path, event.target.checked)}
          className="h-4 w-4 accent-[#102C62]"
        />
        {label}
      </label>
    );
  }

  const isColor =
    path.startsWith("theme.") ||
    key.toLowerCase().includes("color");

  const isLongText =
    [
      "description",
      "copyright",
      "heading",
      "history",
      "vision",
      "mission",
      "duties",
      "functions",
      "secondaryDescription",
    ].includes(key) ||
    (typeof value === "string" && value.length > 100);

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-600">
        {label}
      </label>

      {isColor ? (
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={
              /^#[0-9a-fA-F]{6}$/.test(value || "")
                ? value
                : "#173B67"
            }
            onChange={(event) => onChange(path, event.target.value)}
            className="h-10 w-12 cursor-pointer rounded border border-slate-300 bg-white p-1"
          />

          <input
            value={value ?? ""}
            onChange={(event) => onChange(path, event.target.value)}
            className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#102C62]"
          />
        </div>
      ) : isLongText ? (
        <textarea
          rows={3}
          value={value ?? ""}
          onChange={(event) => onChange(path, event.target.value)}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#102C62] focus:ring-2 focus:ring-blue-100"
        />
      ) : (
        <input
          value={value ?? ""}
          onChange={(event) => onChange(path, event.target.value)}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#102C62] focus:ring-2 focus:ring-blue-100"
        />
      )}
    </div>
  );
}

function setNestedValue(source, path, value) {
  const result = clone(source);
  const keys = path.split(".");
  let current = result;

  for (let index = 0; index < keys.length - 1; index += 1) {
    current = current[keys[index]];
  }

  current[keys[keys.length - 1]] = value;
  return result;
}

function addNestedItem(source, path) {
  const result = clone(source);
  const keys = path.split(".");
  let current = result;

  for (const key of keys) {
    current = current[key];
  }

  current.push(clone(getArrayTemplate(path)));
  return result;
}

function removeNestedItem(source, path, index) {
  const result = clone(source);
  const keys = path.split(".");
  let current = result;

  for (const key of keys) {
    current = current[key];
  }

  current.splice(index, 1);
  return result;
}

export default function NusaGovManageEditorClient() {
  const params = useParams();
  const websiteId = params?.id;

  const [website, setWebsite] = useState(null);
  const [config, setConfig] = useState(null);
  const [sectionSettings, setSectionSettings] = useState([]);
  const [activeSection, setActiveSection] = useState("identity");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const loadWebsite = useCallback(async () => {
    if (!websiteId) return;

    setLoading(true);
    setError("");

    try {
      const [websiteResponse, configResponse] = await Promise.all([
        fetch(`/api/websites/${encodeURIComponent(websiteId)}`, {
          credentials: "include",
          cache: "no-store",
        }),
        fetch(`/api/websites/${encodeURIComponent(websiteId)}/config`, {
          credentials: "include",
          cache: "no-store",
        }),
      ]);

      if (!websiteResponse.ok || !configResponse.ok) {
        throw new Error("Gagal mengambil data website.");
      }

      const websiteResult = await websiteResponse.json();
      const configResult = await configResponse.json();

      const websiteData =
        websiteResult.data || websiteResult.website || websiteResult;

      const configData =
        configResult.data?.config ||
        configResult.config ||
        configResult.data ||
        configResult;

      if (websiteData?.template?.slug !== "nusagov") {
        throw new Error(
          "Website ini tidak menggunakan template NusaGov."
        );
      }

      const normalizedConfig = normalizePreviewValue(configData);

      setWebsite(websiteData);
      setConfig(normalizedConfig);

      const savedSections = Array.isArray(
        normalizedConfig.editorSections
      )
        ? normalizedConfig.editorSections
        : [];

      setSectionSettings(
        sectionDefinitions.map((definition, index) => {
          const saved = savedSections.find(
            (item) => item.id === definition.id
          );

          return {
            ...definition,
            visible: saved?.visible !== false,
            order: saved?.order ?? index,
          };
        })
      );
    } catch (loadError) {
      setError(loadError.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }, [websiteId]);

  useEffect(() => {
    loadWebsite();
  }, [loadWebsite]);

  const updateField = useCallback((path, value) => {
    setConfig((current) => setNestedValue(current, path, value));
    setSuccess(false);
  }, []);

  const addItem = useCallback((path) => {
    setConfig((current) => addNestedItem(current, path));
    setSuccess(false);
  }, []);

  const removeItem = useCallback((path, index) => {
    setConfig((current) => removeNestedItem(current, path, index));
    setSuccess(false);
  }, []);

  const updateSection = (id, updates) => {
    setSectionSettings((current) =>
      current.map((section) =>
        section.id === id ? { ...section, ...updates } : section
      )
    );

    setSuccess(false);
  };

  const moveSection = (id, direction) => {
    setSectionSettings((current) => {
      const sorted = [...current].sort(
        (a, b) => a.order - b.order
      );

      const index = sorted.findIndex(
        (section) => section.id === id
      );

      const targetIndex = index + direction;

      if (targetIndex < 0 || targetIndex >= sorted.length) {
        return current;
      }

      [sorted[index], sorted[targetIndex]] = [
        sorted[targetIndex],
        sorted[index],
      ];

      return sorted.map((section, order) => ({
        ...section,
        order,
      }));
    });

    setSuccess(false);
  };

  const saveChanges = async () => {
    if (!config || saving) return;

    setSaving(true);
    setError("");
    setSuccess(false);

    try {
      const editorSections = sectionSettings.map(
        ({ id, visible, order }) => ({
          id,
          visible,
          order,
        })
      );

      const response = await fetch(
        `/api/websites/${encodeURIComponent(websiteId)}/config`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            config: {
              ...config,
              editorSections,
            },
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || "Gagal menyimpan perubahan website."
        );
      }

      setConfig((current) => ({
        ...current,
        editorSections,
      }));

      setSuccess(true);
    } catch (saveError) {
      setError(
        saveError.message || "Terjadi kesalahan saat menyimpan."
      );
    } finally {
      setSaving(false);
    }
  };

  const orderedSections = useMemo(
    () =>
      [...sectionSettings].sort(
        (a, b) => a.order - b.order
      ),
    [sectionSettings]
  );

  const activeDefinition = sectionDefinitions.find(
    (section) => section.id === activeSection
  );

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle
          className="animate-spin text-[#102C62]"
          size={30}
        />
      </div>
    );
  }

  if (!config || !website) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        <AlertCircle className="mb-2" size={20} />
        {error || "Data website tidak ditemukan."}
      </div>
    );
  }

  const previewConfig = {
    ...config,
    editorSections: sectionSettings.map(
      ({ id, visible, order }) => ({
        id,
        visible,
        order,
      })
    ),
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/websites"
              className="rounded-md border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
            >
              <ArrowLeft size={18} />
            </Link>

            <div>
              <h1 className="text-lg font-bold text-slate-900">
                NusaGov Editor
              </h1>

              <p className="text-xs text-slate-500">
                {website.name || config.siteName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/websites/${websiteId}/preview`}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Eye size={16} />
              Full Preview
            </Link>

            <button
              type="button"
              onClick={saveChanges}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-md bg-[#102C62] px-4 py-2 text-sm font-semibold text-white hover:bg-[#183c7d] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />
              ) : (
                <Save size={16} />
              )}

              {saving ? "Menyimpan..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-5 p-5 xl:grid-cols-[260px_minmax(0,1fr)_minmax(380px,1fr)]">
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-3">
          <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Website Settings
          </p>

          <button
            type="button"
            onClick={() => setActiveSection("identity")}
            className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium ${
              activeSection === "identity"
                ? "bg-blue-50 text-[#102C62]"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Palette size={17} />
            Identity & Theme
          </button>

          <p className="mt-5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Content Sections
          </p>

          {orderedSections.map((section) => {
            const Icon = section.icon;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium ${
                  activeSection === section.id
                    ? "bg-blue-50 text-[#102C62]"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon size={17} />

                <span className="flex-1">
                  {section.label}
                </span>

                {!section.visible && (
                  <span className="text-[10px] text-slate-400">
                    Hidden
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">
          {activeSection === "identity" ? (
            <div className="space-y-5">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Identity & Theme
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Atur nama website, logo, dan warna visual NusaGov.
                </p>
              </div>

              <FieldEditor
                value={config.siteName ?? ""}
                path="siteName"
                websiteId={websiteId}
                onChange={updateField}
                onAdd={addItem}
                onRemove={removeItem}
              />

              <FieldEditor
                value={config.logo ?? ""}
                path="logo"
                websiteId={websiteId}
                onChange={updateField}
                onAdd={addItem}
                onRemove={removeItem}
              />

              <FieldEditor
                value={config.theme || {}}
                path="theme"
                websiteId={websiteId}
                onChange={updateField}
                onAdd={addItem}
                onRemove={removeItem}
              />
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {activeDefinition?.label}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Kelola konten section ini.
                  </p>
                </div>

                <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <input
                    type="checkbox"
                    checked={
                      sectionSettings.find(
                        (section) => section.id === activeSection
                      )?.visible !== false
                    }
                    onChange={(event) =>
                      updateSection(activeSection, {
                        visible: event.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#102C62]"
                  />

                  Tampilkan section
                </label>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-3">
                <span className="flex-1 text-xs text-slate-600">
                  Posisi section
                </span>

                <button
                  type="button"
                  onClick={() => moveSection(activeSection, -1)}
                  className="rounded border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100"
                  aria-label="Pindah ke atas"
                >
                  <ChevronUp size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => moveSection(activeSection, 1)}
                  className="rounded border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100"
                  aria-label="Pindah ke bawah"
                >
                  <ChevronDown size={16} />
                </button>
              </div>

              {config[activeSection] !== undefined ? (
                <FieldEditor
                  value={config[activeSection]}
                  path={activeSection}
                  websiteId={websiteId}
                  onChange={updateField}
                  onAdd={addItem}
                  onRemove={removeItem}
                />
              ) : (
                <p className="text-sm text-slate-500">
                  Konten section belum tersedia.
                </p>
              )}
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              <AlertCircle size={16} className="shrink-0" />
              {error}
            </div>
          )}

          {success && (
            <div className="mt-5 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-xs text-green-700">
              <Check size={16} />
              Perubahan berhasil disimpan.
            </div>
          )}
        </section>

        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Live Preview
              </h2>

              <p className="text-[11px] text-slate-500">
                Tampilan sementara berdasarkan perubahan editor.
              </p>
            </div>

            <span className="rounded bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-700">
              LIVE
            </span>
          </div>

          <div className="max-h-[calc(100vh-190px)] overflow-auto">
            <div className="origin-top-left">
              <NusaGovRenderer config={previewConfig} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}