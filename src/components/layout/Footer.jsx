import { profile } from "../../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 py-8 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
      <p>© {new Date().getFullYear()} {profile.name}. Built with React, TailwindCSS, multilingual content, and real project experience.</p>
    </footer>
  );
}
