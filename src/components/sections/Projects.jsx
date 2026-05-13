import { projects } from "../../data/projects";
import { useLanguage } from "../../hooks/useLanguage";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { TechPill } from "../ui/TechPill";

export function Projects() {
  const { language, t } = useLanguage();

  const sortedProjects = [...projects].sort(
    (a, b) => (a.priority || 99) - (b.priority || 99)
  );

  return (
    <Section id="projects" className="section-divider">
      <SectionTitle
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        description={t.projects.description}
      />

      <div className="grid gap-5 md:grid-cols-2">
        {sortedProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.05}>
            <Card className="h-full">
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge>{t.projects.filters[project.category]}</Badge>

                <Badge tone="slate">
                  {project.status?.[language] || project.status?.en}
                </Badge>
              </div>

              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                {project.title?.[language] || project.title?.en}
              </h3>

              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                {project.shortDescription?.[language] ||
                  project.shortDescription?.en}
              </p>

              <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
                <strong className="text-slate-800 dark:text-white">
                  {t.projects.labels.role}:{" "}
                </strong>
                {project.role?.[language] || project.role?.en}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech, techIndex) => (
                  <TechPill key={`${project.id}-${tech}-${techIndex}`}>
                    {tech}
                  </TechPill>
                ))}
              </div>

              {(project.links?.demo || project.links?.github) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-cyan-500 px-5 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
                    >
                      {t.projects.buttons.demo}
                    </a>
                  )}

                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                    >
                      {t.projects.buttons.github}
                    </a>
                  )}
                </div>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}