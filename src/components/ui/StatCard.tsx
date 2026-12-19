import { CountUp, SpotlightCard, scaleIn } from "./motion";

interface StatCardProps {
  label: string;
  value: string;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <SpotlightCard variants={scaleIn} className="bg-white dark:bg-[#121826] p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:shadow-md transition-shadow group">
      <div className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors font-mono">
        <CountUp value={value} duration={1.1} />
      </div>
      <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mt-1">{label}</div>
    </SpotlightCard>
  );
}
