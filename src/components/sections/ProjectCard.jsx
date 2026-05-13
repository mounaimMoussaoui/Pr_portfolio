// src/components/sections/ProjectCard.jsx

import { motion } from "framer-motion";

export default function ProjectCard({ project, lang, t, onOpen }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
          {t.projects.filters[project.category]}
        </span>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-white/10 dark:text-slate-300">
          {project.status[lang]}
        </span>
      </div>

      <h3 className="mb-3 text-2xl font-bold text-slate-950 dark:text-white">
        {project.title[lang]}
      </h3>

      <p className="mb-5 text-sm leading-7 text-slate-600 dark:text-slate-300">
        {project.shortDescription[lang]}
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => onOpen(project)}
          className="rounded-full bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
        >
          {t.projects.buttons.details}
        </button>

        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-slate-100 px-5 py-2 text-sm text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-white"
          >
            {t.projects.buttons.demo}
          </a>
        )}

        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-slate-100 px-5 py-2 text-sm text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-white"
          >
            {t.projects.buttons.github}
          </a>
        )}
      </div>
    </motion.article>
  );
}