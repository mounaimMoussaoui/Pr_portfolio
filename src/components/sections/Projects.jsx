import { projects } from "../../data/projects";
import { useLanguage } from "../../hooks/useLanguage";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { TechPill } from "../ui/TechPill";

export function Projects() {
  const { t } = useLanguage();
  return (
    <Section className="section-divider">
      <SectionTitle eyebrow="Work" title={t.sections.projects} description="A balanced portfolio: private real systems, collaboration, deployment practice, Firebase practice, and improvement-focused projects." />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.slice(1).map((project, index) => (
          <Reveal key={project.title} delay={index * 0.05}>
            <Card className="h-full">
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge>{project.type}</Badge>
                <Badge tone="slate">{project.status}</Badge>
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">{project.title}</h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => <TechPill key={tech}>{tech}</TechPill>)}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
