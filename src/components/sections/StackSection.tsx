import { motion } from "motion/react";
import { Cpu } from "lucide-react";
import { skills } from "../../data";
import { StatCard } from "../ui/StatCard";
import { EASE_OUT, SplitWords, SpotlightCard, StaggerGroup, fadeUp, pageMotionProps, stagger } from "../ui/motion";

export function StackSection() {
  return (
    <motion.section 
      key="stack"
      {...pageMotionProps}
      className="grid grid-cols-1 md:grid-cols-2 gap-12"
    >
      <div className="space-y-8">
        <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.02] text-zinc-900 dark:text-white">
          <SplitWords text="Technical Arsenal" />
        </h2>
        <StaggerGroup each={0.1} delay={0.1} className="grid grid-cols-1 gap-6">
          {skills.map(cat => (
            <SpotlightCard key={cat.type} lift={false} variants={fadeUp} className="bg-white dark:bg-[#121826] p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
              <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-4 uppercase tracking-widest font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.color }} />
                {cat.type}
              </div>
              <motion.div variants={stagger(0.035, 0.1)} className="flex flex-wrap gap-3">
                {cat.items.map(skill => (
                  <motion.div
                    key={typeof skill === 'string' ? skill : skill.name}
                    variants={{
                      hidden: { opacity: 0, y: 10, scale: 0.8 },
                      show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 22 } },
                    }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 flex items-center justify-center group-hover:bg-white dark:group-hover:bg-zinc-700/80 group-hover:shadow-md transition-all duration-300 border border-zinc-200/80 dark:border-zinc-700/60 group-hover:border-zinc-300 dark:group-hover:border-zinc-600">
                      <img 
                        src={typeof skill === 'string' ? skill : `/tech/${skill.icon}`} 
                        alt={typeof skill === 'string' ? skill : skill.name} 
                        className="w-6 h-6 object-contain transition-transform duration-300 group-hover:scale-110" 
                        loading="eager"
                        decoding="async"
                        width={24}
                        height={24}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white font-medium">
                      {typeof skill === 'string' ? skill : skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </SpotlightCard>
          ))}
        </StaggerGroup>
      </div>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.2 }}
          className="bg-white dark:bg-[#121826] rounded-2xl border border-zinc-200/80 dark:border-zinc-800 p-8 flex items-center justify-center relative overflow-hidden h-64 shadow-xs"
        >
          {/* concentric rings pulsing outward behind the chip */}
          {[0, 1, 2].map((ring) => (
            <motion.span
              key={ring}
              aria-hidden
              className="absolute left-1/2 top-[38%] w-24 h-24 -ml-12 -mt-12 rounded-full border border-blue-500/30 dark:border-blue-400/25"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.6, 2.6], opacity: [0.7, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, delay: ring * 1.2, ease: "easeOut" }}
            />
          ))}
          <div className="relative z-10 text-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mx-auto mb-5 border border-zinc-200 dark:border-zinc-700"
            >
              <Cpu className="text-zinc-800 dark:text-zinc-200 w-9 h-9" />
            </motion.div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 font-mono">System Development</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-xs mx-auto leading-relaxed">
              Specializing in internal enterprise solutions and digital transformation.
            </p>
          </div>
        </motion.div>
        <StaggerGroup each={0.08} delay={0.3} className="grid grid-cols-2 gap-4">
          <StatCard label="Languages" value="9+" />
          <StatCard label="Frameworks" value="11+" />
          <StatCard label="Tools" value="9+" />
          <StatCard label="Platforms" value="6+" />
        </StaggerGroup>
      </div>
    </motion.section>
  );
}
