export function Button({ children, href = "#", variant = "primary", className = "" }) {
  const base = "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900";
  const variants = {
    primary: "bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-400/20 hover:-translate-y-0.5 hover:bg-cyan-300",
    secondary: "border border-slate-300 bg-white/70 text-slate-900 hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10",
    ghost: "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10",
  };
  return <a href={href} className={`${base} ${variants[variant]} ${className}`}>{children}</a>;
}
