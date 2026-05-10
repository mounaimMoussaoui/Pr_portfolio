import { profile } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

export function Contact() {
  const { t } = useLanguage();
  return (
    <Section id="contact" className="section-divider pb-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 p-8 text-center text-white shadow-2xl shadow-cyan-900/20 md:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.25),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_32%)]" />
          <div className="relative">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-300">Contact</p>
            <h2 className="mt-4 text-3xl font-black md:text-5xl">{t.sections.contact}</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">{profile.availability}. I can help with modern web apps, dashboards, admin systems, local deployment, maintaining existing PHP/Laravel apps, and improving UI/UX.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href={profile.links.github}>GitHub</Button>
              <Button href={profile.links.livePortfolio} variant="secondary">Current live portfolio</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
