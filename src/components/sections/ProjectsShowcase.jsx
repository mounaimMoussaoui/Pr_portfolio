import { useMemo, useState } from "react";
import { projects, projectCategories } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import CaseStudyModal from "./CaseStudyModal";
import { useLanguage } from "../../hooks/useLanguage";

const filters = ["all", ...Object.values(projectCategories)];

export default function ProjectsShowcase() {
  const { lang, t, direction } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    return projects
      .filter((project) =>
        activeFilter === "all" ? true : project.category === activeFilter
      )
      .sort((a, b) => a.priority - b.priority);
  }, [activeFilter]);

  return (
    <section id="projects" dir={direction} className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">
            {t.projects.eyebrow}
          </p>

          <h2 className="text-4xl font-bold text-slate-950 dark:text-white md:text-5xl">
            {t.projects.title}
          </h2>

          <p className="mt-4 text-slate-600 dark:text-slate-300">
            {t.projects.description}
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                activeFilter === filter
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              }`}
            >
              {filter === "all"
                ? t.projects.filters.all
                : t.projects.filters[filter]}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              t={t}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          lang={lang}
          t={t}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}