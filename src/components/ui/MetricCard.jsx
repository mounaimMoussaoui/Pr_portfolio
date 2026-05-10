export function MetricCard({ value, label }) {
  return (
    <div className="glass-card rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40">
      <strong className="block text-2xl text-slate-900 dark:text-white">{value}</strong>
      <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">{label}</span>
    </div>
  );
}
