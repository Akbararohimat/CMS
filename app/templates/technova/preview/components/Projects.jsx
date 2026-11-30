import { ArrowUpRight } from "lucide-react";

export default function Projects({ config }) {
  if (!config) return null;

  const projectsConfig = config.projects || {};
  const projects = Array.isArray(projectsConfig.items)
    ? projectsConfig.items
    : [];

  return (
    <section
      id="projects"
      className="overflow-hidden bg-emerald-950 py-24 text-white lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            {projectsConfig.eyebrow && (
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                {projectsConfig.eyebrow}
              </span>
            )}

            <h2 className="mt-5 max-w-xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {projectsConfig.heading || "Ideas Into"}
              {projectsConfig.highlightText && (
                <>
                  <br />
                  <span className="text-emerald-300">
                    {projectsConfig.highlightText}
                  </span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:justify-self-end lg:max-w-md">
            {projectsConfig.description && (
              <p className="text-base leading-8 text-emerald-100/75">
                {projectsConfig.description}
              </p>
            )}

            {projectsConfig.buttonText && (
              <a
                href={projectsConfig.buttonHref || "#contact"}
                className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-emerald-300"
              >
                {projectsConfig.buttonText}
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </div>

        {projects.length > 0 && (
          <div className="grid gap-6 lg:grid-cols-2 lg:grid-rows-2">
            {projects.map((project, index) => {
              const featured = project.featured === true;

              return (
                <article
                  key={`${project.number || index}-${index}`}
                  className={`group relative overflow-hidden bg-emerald-900 ${
                    featured
                      ? "min-h-[480px] lg:row-span-2 lg:min-h-[680px]"
                      : "grid min-h-[280px] grid-cols-1 sm:grid-cols-2"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      featured
                        ? "absolute inset-0"
                        : "min-h-[220px] sm:min-h-full"
                    }`}
                  >
                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.title || "Project"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}

                    {featured && (
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/20 to-transparent" />
                    )}
                  </div>

                  <div
                    className={`relative flex flex-col justify-between ${
                      featured
                        ? "min-h-[480px] justify-end p-7 sm:min-h-[680px] sm:p-10"
                        : "p-6 sm:p-7"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-semibold text-emerald-200">
                        / {project.number || String(index + 1).padStart(2, "0")}
                      </span>

                      {project.category && (
                        <span className="text-xs font-medium uppercase tracking-wider text-emerald-100/80">
                          {project.category}
                        </span>
                      )}
                    </div>

                    <div className={featured ? "mt-auto" : "mt-10"}>
                      <h3
                        className={`font-bold tracking-tight text-white ${
                          featured
                            ? "max-w-lg text-3xl sm:text-4xl"
                            : "text-xl"
                        }`}
                      >
                        {project.title}
                      </h3>

                      {project.description && (
                        <p className="mt-3 max-w-md text-sm leading-7 text-emerald-100/75">
                          {project.description}
                        </p>
                      )}

                      <a
                        href={project.href || "#contact"}
                        aria-label={`Explore ${project.title || "project"}`}
                        className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200/40 text-white transition-colors hover:bg-white hover:text-emerald-950"
                      >
                        <ArrowUpRight size={19} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
