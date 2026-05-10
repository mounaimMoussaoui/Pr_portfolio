export function Card({ children, className = "" }) {
  return <div className={`glass-card rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 ${className}`}>{children}</div>;
}
