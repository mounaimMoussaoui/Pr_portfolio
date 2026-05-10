import { languageNames } from "../../i18n";
import { useLanguage } from "../../hooks/useLanguage";
import { useTheme } from "../../hooks/useTheme";
import { profile } from "../../data/profile";
import { Container } from "../ui/Container";

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const links = [
    ["home", t.nav.home],
    ["projects", t.nav.projects],
    ["skills", t.nav.skills],
    ["hosting", "Systems"],
    ["journey", t.nav.journey],
    ["contact", t.nav.contact],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/75 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/70">
      <Container>
        <nav className="flex items-center justify-between py-4">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-900 text-sm font-black text-cyan-300 shadow-lg shadow-cyan-900/10 transition group-hover:rotate-3 dark:bg-white dark:text-slate-900">MM</span>
            <span className="hidden sm:block">
              <span className="block text-sm font-black text-slate-900 dark:text-white">{profile.name}</span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">MERN Developer</span>
            </span>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {links.map(([href, label]) => (
              <a key={href} href={`#${href}`} className="text-sm font-semibold text-slate-600 transition hover:text-cyan-500 dark:text-slate-300 dark:hover:text-cyan-300">
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 outline-none transition hover:border-cyan-400 dark:border-white/10 dark:bg-slate-900 dark:text-white"
              aria-label="Change language"
            >
              {Object.entries(languageNames).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
            <button onClick={toggleTheme} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-cyan-400 dark:border-white/10 dark:bg-slate-900 dark:text-white">
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </nav>
      </Container>
    </header>
  );
}
