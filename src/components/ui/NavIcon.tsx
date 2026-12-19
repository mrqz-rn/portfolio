import { motion } from "motion/react";
import { ReactNode } from "react";

interface NavIconProps {
  icon: ReactNode;
  active?: boolean;
  onClick: () => void;
  label?: string;
}

export function NavIcon({ icon, active, onClick, label }: NavIconProps) {
  return (
    <button 
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-current={active ? "page" : undefined}
      className={`relative group p-2.5 rounded-xl transition-colors duration-200 cursor-pointer ${
        active 
          ? 'text-zinc-900 dark:text-white' 
          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
      }`}
    >
      {active && (
        <motion.div 
          layoutId="nav-active"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
          className="absolute inset-0 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-xs"
        />
      )}
      <motion.span
        className="relative inline-flex"
        animate={{ y: active ? -2 : 0, scale: active ? 1.08 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
      >
        {icon}
      </motion.span>
      {label && (
        <span className="max-md:hidden absolute left-full ml-4 px-2 py-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-[10px] rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
          {label}
        </span>
      )}
    </button>
  );
}

