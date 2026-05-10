export function Badge({ children, tone = "cyan" }) {
  const tones = {
    cyan: "border-cyan-400/30 bg-cyan-400/10 text-cyan-700 dark:text-cyan-300",
    slate: "border-slate-300 bg-white/70 text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-300",
  };
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${tones[tone]}`}>{children}</span>;
}
