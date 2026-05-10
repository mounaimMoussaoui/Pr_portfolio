import { Reveal } from "./Reveal";

export function SectionTitle({ eyebrow, title, description }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && <p className="mb-3 text-sm font-black uppercase tracking-[0.32em] text-cyan-500">{eyebrow}</p>}
      <h2 className="gradient-text text-3xl font-black tracking-tight md:text-5xl">{title}</h2>
      {description && <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">{description}</p>}
    </Reveal>
  );
}
