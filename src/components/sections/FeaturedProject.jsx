import { projects } from "../../data/projects";
import { useLanguage } from "../../hooks/useLanguage";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { TechPill } from "../ui/TechPill";

export function FeaturedProject() {
  const { t } = useLanguage();
  const project = projects[0];

  return (
    <Section id="projects" className="section-divider">
      <SectionTitle eyebrow="Case study" title={t.sections.featured} description="Your strongest proof is the real administration system. We show it as a safe private case study without exposing source code, database, credentials, or real data." />
      <Reveal>
        <Card className="grid gap-8 overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative rounded-3xl bg-slate-900 p-6 text-white ring-1 ring-white/10">
            <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_38%)]" />
            <div className="relative">
              <Badge>{project.type}</Badge>
              <h3 className="mt-5 text-3xl font-black md:text-4xl">{project.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
              <p className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-6 text-cyan-100">{project.privacy}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => <TechPill key={tech}>{tech}</TechPill>)}
              </div>
            </div>
          </div>
          <div className="py-2">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-500">Business features</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div key={feature} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm leading-6 text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                  {feature}
                </div>
              ))}
            </div>
            <p className="mt-6 leading-7 text-slate-600 dark:text-slate-300"><strong className="text-slate-900 dark:text-white">Impact:</strong> {project.impact}</p>
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}
