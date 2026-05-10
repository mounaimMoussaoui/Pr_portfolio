import { useLanguage } from "../../hooks/useLanguage";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";

const items = [
  ["Local server hosting", "Deploying internal applications on LAN environments for administrative teams."],
  ["Windows Server 2019 & Hyper-V", "Working with virtual machines, hosted apps, and internal infrastructure."],
  ["Maintenance", "Fixing issues and improving features in existing PHP/Laravel/local applications."],
  ["Security learning", "Learning OWASP basics, SQL injection risks, authentication, and safer workflows."],
  ["Cloud practice", "Deploying apps on Netlify, Render, and experimenting with Firebase."],
  ["Docker learning", "Studying containerization to make apps run anywhere with fewer dependency problems."],
];

export function Hosting() {
  const { t } = useLanguage();
  return (
    <Section id="hosting" className="section-divider">
      <SectionTitle eyebrow="Systems" title={t.sections.hosting} description="This part separates you from frontend-only portfolios because you worked with real local infrastructure, servers, and application maintenance." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map(([title, description], index) => (
          <Reveal key={title} delay={index * 0.04}>
            <Card className="h-full">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400/10 text-lg font-black text-cyan-500">{String(index + 1).padStart(2, "0")}</div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
