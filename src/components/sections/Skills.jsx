import { skills, languages } from "../../data/skills";
import { useLanguage } from "../../hooks/useLanguage";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";
import { TechPill } from "../ui/TechPill";

export function Skills() {
  const { t } = useLanguage();
  return (
    <Section id="skills" className="section-divider">
      <SectionTitle eyebrow="Stack" title={t.sections.skills} description="Grouped by real capability instead of fake percentage bars. This shows what you can build, maintain, deploy, and continue learning." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, index) => (
          <Reveal key={group.category} delay={index * 0.04}>
            <Card className="h-full">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">{group.category}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => <TechPill key={item}>{item}</TechPill>)}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <Card>
          <h3 className="text-lg font-black text-slate-900 dark:text-white">Languages</h3>
          <div className="mt-5 grid gap-3 md:grid-cols-4">
            {languages.map((language) => (
              <div key={language.name} className="rounded-2xl bg-slate-50 p-4 dark:bg-white/[0.04]">
                <strong className="text-slate-900 dark:text-white">{language.name}</strong>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{language.level}</p>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}
