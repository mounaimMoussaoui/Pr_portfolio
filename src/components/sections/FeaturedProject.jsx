// src/components/sections/FeaturedProject.jsx

import { motion } from "framer-motion";
import { publicProjects } from "../../data/publicProjects";
import { useLanguage } from "../../hooks/useLanguage";

const categoryLabels = {
  en: {
    collaboration: "Collaboration",
    practice: "Practice project",
    frontend: "Frontend training",
    view: "View project",
    demo: "Live demo",
    github: "GitHub",
    role: "My role",
  },
  fr: {
    collaboration: "Collaboration",
    practice: "Projet pratique",
    frontend: "Entraînement Frontend",
    view: "Voir le projet",
    demo: "Démo live",
    github: "GitHub",
    role: "Mon rôle",
  },
  ar: {
    collaboration: "تعاون",
    practice: "مشروع تطبيقي",
    frontend: "تدريب Frontend",
    view: "عرض المشروع",
    demo: "معاينة مباشرة",
    github: "GitHub",
    role: "دوري",
  },
  de: {
    collaboration: "Zusammenarbeit",
    practice: "Praxisprojekt",
    frontend: "Frontend-Übung",
    view: "Projekt ansehen",
    demo: "Live-Demo",
    github: "GitHub",
    role: "Meine Rolle",
  },
};

const sectionText = {
  en: {
    eyebrow: "Public projects",
    title: "Public apps and learning projects I can safely share.",
    description:
      "This section focuses only on public-safe work: collaboration, Firebase practice, frontend templates, and deployed learning projects.",
  },
  fr: {
    eyebrow: "Projets publics",
    title: "Applications publiques et projets d’apprentissage partageables.",
    description:
      "Cette section présente uniquement des projets sûrs à partager : collaboration, Firebase, templates frontend et projets d’apprentissage déployés.",
  },
  ar: {
    eyebrow: "مشاريع عامة",
    title: "تطبيقات ومشاريع تدريبية يمكنني مشاركتها بأمان.",
    description:
      "هذا القسم يعرض فقط الأعمال الآمنة للمشاركة: مشاريع تعاونية، Firebase، قوالب Frontend، ومشاريع تدريبية منشورة.",
  },
  de: {
    eyebrow: "Öffentliche Projekte",
    title: "Öffentliche Apps und Lernprojekte, die ich sicher teilen kann.",
    description:
      "Dieser Bereich zeigt nur sicher teilbare Arbeiten: Zusammenarbeit, Firebase, Frontend-Templates und veröffentlichte Lernprojekte.",
  },
};

export default function FeaturedProject() {
  const { lang, direction } = useLanguage();
  const text = sectionText[lang] || sectionText.en;
  const labels = categoryLabels[lang] || categoryLabels.en;

  return (
    <section id="featured-projects" dir={direction} className="py-24">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 max-w-3xl"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">
            {text.eyebrow}
          </p>

          <h2 className="text-4xl font-black text-slate-950 dark:text-white md:text-5xl">
            {text.title}
          </h2>

          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            {text.description}
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {publicProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="group flex min-h-[420px] flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
                  {labels[project.category]}
                </span>
              </div>

              <h3 className="mb-3 text-2xl font-black text-slate-950 dark:text-white">
                {project.title[lang]}
              </h3>

              <p className="mb-5 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {project.shortDescription[lang]}
              </p>

              <div className="mb-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  {labels.role}
                </p>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {project.role[lang]}
                </p>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-cyan-500 px-5 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
                  >
                    {labels.demo}
                  </a>
                )}

                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    {labels.github}
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}