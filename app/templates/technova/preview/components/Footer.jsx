"use client";

import { ArrowUpRight } from "lucide-react";

export default function Footer({ config }) {
  if (!config) return null;

  const siteName = config.siteName || "Website";
  const logo = config.logo || "";
  const footer = config.footer || {};

  const description = footer.description || "";
  const linkGroups = Array.isArray(footer.linkGroups)
    ? footer.linkGroups
    : [];
  const socialLinks = Array.isArray(footer.socialLinks)
    ? footer.socialLinks.filter((item) => item.href)
    : [];

  const email = footer.email || "";
  const phone = footer.phone || "";
  const address = footer.address || "";
  const copyright =
    footer.copyright ||
    `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`;

  return (
    <footer className="bg-emerald-950 text-white">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-2.5">
              {logo ? (
                <img
                  src={logo}
                  alt={siteName}
                  className="h-10 w-auto max-w-40 object-contain"
                />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-xl font-bold text-white">
                  {siteName.charAt(0).toUpperCase()}
                </span>
              )}

              {!logo && (
                <span className="text-2xl font-bold tracking-tight">
                  {siteName}
                </span>
              )}
            </a>

            {description && (
              <p className="mt-6 text-sm leading-7 text-emerald-100/65">
                {description}
              </p>
            )}

            {socialLinks.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={`${social.label}-${index}`}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-emerald-100 transition-colors hover:border-emerald-400 hover:bg-emerald-800 hover:text-white"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {linkGroups.map((group, index) => (
            <div key={`${group.title}-${index}`}>
              <h3 className="text-sm font-bold">{group.title}</h3>

              <ul className="mt-6 space-y-4">
                {(Array.isArray(group.links) ? group.links : []).map(
                  (link, linkIndex) => (
                    <li key={`${link.label}-${linkIndex}`}>
                      <a
                        href={link.href || "#"}
                        className="text-sm text-emerald-100/65 transition-colors hover:text-emerald-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}

          {(email || phone || address) && (
            <div>
              <h3 className="text-sm font-bold">Get in Touch</h3>

              <div className="mt-6 space-y-4 text-sm leading-6 text-emerald-100/65">
                {email && <p>{email}</p>}
                {phone && <p>{phone}</p>}
                {address && <p>{address}</p>}
              </div>

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition-colors hover:text-white"
                >
                  Send an Email
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-emerald-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{copyright}</p>

          <p>
            Designed with care by{" "}
            <span className="font-semibold text-emerald-300">
              Comtronics
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
