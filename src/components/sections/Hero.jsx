import { motion } from "motion/react";
import { profile } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { MetricCard } from "../ui/MetricCard";
import { TechPill } from "../ui/TechPill";

const heroStack = ["React", "TypeScript", "Node.js", "MongoDB", "LAN", "Docker learning"];

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <Badge>{t.hero.badge}</Badge>
          <h1 className="gradient-text mt-6 max-w-5xl text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{t.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">{t.hero.primary}</Button>
            <Button href="#contact" variant="secondary">{t.hero.secondary}</Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {heroStack.map((item) => <TechPill key={item}>{item}</TechPill>)}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.stats.map((stat) => <MetricCard key={stat.label} value={stat.value} label={stat.label} />)}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.1 }} className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-cyan-400/20 blur-3xl" />
          <div className="glass-card rounded-[2rem] p-4">
            <div className="rounded-[1.5rem] bg-slate-900 p-6 text-white ring-1 ring-white/10">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex gap-2"><span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-yellow-400" /><span className="h-3 w-3 rounded-full bg-green-400" /></div>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">Real work</span>
              </div>
              <p className="text-sm font-semibold text-cyan-300">{profile.role}</p>
              <h3 className="mt-3 text-2xl font-black">Real systems, not only UI demos.</h3>
              <div className="mt-6 space-y-3 text-sm text-slate-300">
                {[
                  "Administrative platforms",
                  "Role-based authentication",
                  "Dashboards and statistics",
                  "A4 printing workflows",
                  "Local server / LAN deployment",
                ].map((item) => <p key={item}>✓ {item}</p>)}
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-300">
                Current direction: MERN + TypeScript, server deployment, cybersecurity basics, Docker, and AI/ML learning.
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
