import {
  Code2,
  Cloud,
  Lightbulb,
  ArrowUpRight,
  Smartphone,
  ShieldCheck,
  Database,
  Monitor,
  Settings,
  Globe,
  Server,
  BriefcaseBusiness,
} from "lucide-react";

const iconMap = {
  code: Code2,
  cloud: Cloud,
  lightbulb: Lightbulb,
  smartphone: Smartphone,
  shield: ShieldCheck,
  database: Database,
  monitor: Monitor,
  settings: Settings,
  globe: Globe,
  server: Server,
  briefcase: BriefcaseBusiness,
};

export default function Services({ config }) {
  if (!config) return null;

  const services = config.services || {};
  const items = Array.isArray(services.items) ? services.items : [];

  return (
    <section id="services" className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {services.eyebrow && (
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              {services.eyebrow}
            </span>
          )}

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {services.heading || "Technology Solutions"}
            {services.highlightText && (
              <>
                {" "}
                <span className="text-emerald-700">
                  {services.highlightText}
                </span>
              </>
            )}
          </h2>

          {services.description && (
            <p className="mt-5 text-base leading-8 text-slate-600">
              {services.description}
            </p>
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((service, index) => {
              const Icon = iconMap[service.icon] || Lightbulb;

              return (
                <article
                  key={`${service.number || index}-${index}`}
                  className="group relative border border-slate-200 bg-white p-8 transition-colors duration-300 hover:border-emerald-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 transition-colors duration-300 group-hover:bg-emerald-950 group-hover:text-white">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-semibold text-slate-300">
                      {service.number || String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-9 text-xl font-bold text-slate-950">
                    {service.title}
                  </h3>

                  {service.description && (
                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {service.description}
                    </p>
                  )}

                  <a
                    href={service.href || "#contact"}
                    aria-label={`Learn more about ${service.title || "service"}`}
                    className="mt-8 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:border-emerald-800 hover:bg-emerald-950 hover:text-white"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
