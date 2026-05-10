import { timeline } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { SectionTitle } from "../ui/SectionTitle";

export function Journey() {
  const { t } = useLanguage();
  return (
    <Section id="journey" className="section-divider bg-white/40 dark:bg-slate-900/20">
      <SectionTitle eyebrow="Timeline" title={t.sections.journey} description="A clear story from fundamentals to real business systems, server environments, and continuous learning." />
      <div className="mx-auto max-w-4xl">
        {timeline.map((item, index) => (
          <Reveal key={`${item.year}-${item.title}`} delay={index * 0.04} className="relative pb-5 last:pb-0">
            <div className="absolute bottom-0 left-[28px] top-16 w-px bg-slate-200 dark:bg-white/10 md:left-[84px]" />
            <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur dark:border-white/10 dark:bg-white/[0.04] md:grid-cols-[120px_1fr]">
              <div className="relative text-xl font-black text-cyan-500">
                <span className="absolute -left-1 top-1 hidden h-4 w-4 rounded-full bg-cyan-400 md:block" />
                {item.year}
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
