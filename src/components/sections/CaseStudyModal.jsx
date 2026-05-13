// src/components/sections/CaseStudyModal.jsx

// export default function CaseStudyModal({ project, onClose }) {
//   if (!project) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
//       <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-slate-950 p-6 text-white shadow-2xl">
//         <div className="mb-6 flex items-start justify-between gap-4">
//           <div>
//             <p className="text-sm text-cyan-400">{project.type}</p>
//             <h2 className="text-3xl font-bold">{project.title}</h2>
//           </div>

//           <button
//             onClick={onClose}
//             className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20"
//           >
//             Close
//           </button>
//         </div>

//         <img
//           src={project.cover}
//           alt={project.title}
//           className="mb-6 max-h-[420px] w-full rounded-2xl object-cover"
//         />

//         <p className="mb-6 text-slate-300">{project.description}</p>

//         <h3 className="mb-3 text-xl font-semibold">Main features</h3>
//         <ul className="mb-6 grid gap-2 sm:grid-cols-2">
//           {project.features.map((feature) => (
//             <li key={feature} className="rounded-xl bg-white/5 p-3">
//               {feature}
//             </li>
//           ))}
//         </ul>

//         <h3 className="mb-3 text-xl font-semibold">Challenges solved</h3>
//         <ul className="mb-6 space-y-2">
//           {project.challenges.map((item) => (
//             <li key={item} className="text-slate-300">
//               • {item}
//             </li>
//           ))}
//         </ul>

//         <div className="flex flex-wrap gap-2">
//           {project.stack.map((tech) => (
//             <span key={tech} className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
//               {tech}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

export default function CaseStudyModal({ project, lang, t, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 text-slate-950 shadow-2xl dark:bg-slate-950 dark:text-white">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-cyan-600 dark:text-cyan-400">
              {t.projects.filters[project.category]}
            </p>

            <h2 className="text-3xl font-bold">{project.title[lang]}</h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-slate-100 px-4 py-2 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20"
          >
            {t.projects.buttons.close}
          </button>
        </div>

        {project.cover && (
          <img
            src={project.cover}
            alt={project.title[lang]}
            className="mb-6 max-h-[420px] w-full rounded-2xl object-cover"
          />
        )}

        <p className="mb-6 text-slate-600 dark:text-slate-300">
          {project.description[lang]}
        </p>

        <h3 className="mb-3 text-xl font-semibold">{t.projects.labels.role}</h3>
        <p className="mb-6 text-slate-600 dark:text-slate-300">
          {project.role[lang]}
        </p>

        <h3 className="mb-3 text-xl font-semibold">
          {t.projects.labels.features}
        </h3>
        <ul className="mb-6 grid gap-2 sm:grid-cols-2">
          {project.features[lang].map((feature) => (
            <li
              key={feature}
              className="rounded-xl bg-slate-100 p-3 dark:bg-white/5"
            >
              {feature}
            </li>
          ))}
        </ul>

        <h3 className="mb-3 text-xl font-semibold">
          {t.projects.labels.challenges}
        </h3>
        <ul className="mb-6 space-y-2">
          {project.challenges[lang].map((item) => (
            <li key={item} className="text-slate-600 dark:text-slate-300">
              • {item}
            </li>
          ))}
        </ul>

        <h3 className="mb-3 text-xl font-semibold">{t.projects.labels.stack}</h3>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-cyan-100 px-3 py-1 text-sm text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}