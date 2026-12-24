import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { jobs } from "../../data";
import { EASE_OUT, PageHeader, fadeUp, pageMotionProps, stagger } from "../ui/motion";

interface ExperienceSectionProps {
  onSelectItem?: (item: any) => void;
}

function formatDuration(start: string, end: string, customDuration?: string): string {
  if (customDuration) return customDuration;

  const parseDate = (str: string): Date => {
    if (str.toLowerCase() === "present") {
      return new Date(); // Dynamically computes current real-time date
    }
    const parts = str.trim().split(/\s+/);
    const monthStr = parts[0] || "jan";
    const yearStr = parts[1] || `${new Date().getFullYear()}`;
    const months: Record<string, number> = {
      jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
      jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
    };
    const month = months[monthStr.toLowerCase().slice(0, 3)] ?? 0;
    const year = parseInt(yearStr, 10) || new Date().getFullYear();
    return new Date(year, month, 1);
  };

  try {
    const startDate = parseDate(start);
    const endDate = parseDate(end);
    let totalMonths = (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth()) + 1;
    if (totalMonths < 1) totalMonths = 1;

    const years = Math.floor(totalMonths / 12);
    const remainingMonths = totalMonths % 12;

    const parts: string[] = [];
    if (years > 0) {
      parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
    }
    if (remainingMonths > 0) {
      parts.push(`${remainingMonths} ${remainingMonths === 1 ? 'mo' : 'mos'}`);
    }
    return parts.join(' ');
  } catch {
    return '';
  }
}

export function ExperienceSection({}: ExperienceSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  return (
    <motion.section 
      key="experience"
      {...pageMotionProps}
      className="max-w-4xl space-y-14"
    >
      {/* Header */}
      <PageHeader
        title="Experience"
        lede="Over 3+ years building across systems development, software engineering, and website support — from internal enterprise platforms to scalable web solutions."
      />

      {/* Timeline List */}
      <div ref={timelineRef} className="relative space-y-16 pl-2 md:pl-0">
        {/* Scroll-linked progress line drawn over the static connectors */}
        <motion.div
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute left-[31.5px] md:left-[27.5px] top-6 bottom-0 w-px origin-top bg-gradient-to-b from-blue-500 via-blue-500/70 to-transparent z-[1] pointer-events-none"
        />
        {jobs.map((exp, i) => {
          const duration = formatDuration(exp.start, exp.end, (exp as any).duration);
          return (
            <motion.div 
              key={exp.company + exp.position}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger(0.08)}
              className="relative flex gap-6 md:gap-8 group"
            >
              {/* Timeline Spine & Avatar */}
              <div className="flex flex-col items-center flex-shrink-0 relative">
                {/* Avatar / Monogram Box */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, scale: 0.6, rotate: -8 },
                    show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 20 } },
                  }}
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white border border-zinc-200/90 dark:border-zinc-800 flex items-center justify-center text-xs font-mono font-bold text-zinc-900 dark:text-white shadow-xs relative z-10 overflow-hidden group-hover:border-zinc-400 dark:group-hover:border-zinc-600 group-hover:shadow-sm transition-all ${exp.wideLogo ? "p-0.5" : "p-2 dark:bg-[#121826]"}`}>
                  {exp.icon ? (
                    <img 
                      src={exp.icon} 
                      alt={exp.company} 
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextElementSibling) {
                          (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'block';
                        }
                      }}
                    />
                  ) : null}
                  <span 
                    className={`text-zinc-800 dark:text-zinc-200 font-bold ${exp.icon ? 'hidden' : 'block'}`}
                  >
                    {exp.monogram || exp.company.slice(0, 2).toUpperCase()}
                  </span>
                </motion.div>

                {/* Vertical connecting line */}
                {i !== jobs.length - 1 && (
                  <div className="w-[1px] bg-zinc-200 dark:bg-zinc-800 flex-grow mt-4" />
                )}
              </div>

              {/* Content Area */}
              <motion.div variants={stagger(0.07, 0.05)} className="flex-1 pb-4">
                {/* Company Info */}
                <motion.div variants={fadeUp} className="space-y-1 mb-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl md:text-3xl font-semibold text-zinc-900 dark:text-white tracking-[-0.03em]">
                      {exp.company}
                    </h3>
                    {exp.link && (
                      <a 
                        href={exp.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label={`Visit ${exp.company} website`}
                        className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all hover:-translate-y-0.5 hover:translate-x-0.5 inline-flex"
                        title={`Visit ${exp.company}`}
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-zinc-500 dark:text-zinc-400 font-mono text-xs md:text-sm">
                    {exp.employmentType && <span className="font-medium text-zinc-700 dark:text-zinc-300">{exp.employmentType}</span>}
                    {exp.location && (
                      <>
                        <span>·</span>
                        <span>{exp.location}</span>
                      </>
                    )}
                    {exp.workSetup && (
                      <>
                        <span>·</span>
                        <span>{exp.workSetup}</span>
                      </>
                    )}
                  </div>
                </motion.div>

                {/* Sub-node / Role Timeline */}
                <motion.div variants={stagger(0.06)} className="pl-4 md:pl-6 border-l border-zinc-200 dark:border-zinc-800 relative space-y-4 my-6">
                  {/* Node dot */}
                  <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:scale-150 transition-all duration-300" />

                  <motion.div variants={fadeUp}>
                    <h4 className="text-lg md:text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                      {exp.position}
                    </h4>
                    <div className="text-zinc-500 dark:text-zinc-400 font-mono text-xs tracking-wider mt-1 flex flex-wrap items-center gap-2">
                      <span className="text-zinc-600 dark:text-zinc-300">{exp.start} — {exp.end}</span>
                      {duration && (
                        <>
                          <span className="text-zinc-300 dark:text-zinc-600">•</span>
                          <span className="text-zinc-900 dark:text-white font-medium">{duration}</span>
                        </>
                      )}
                    </div>
                  </motion.div>

                  {/* Summary */}
                  <motion.p variants={fadeUp} className="text-zinc-600 dark:text-zinc-300 text-sm md:text-base leading-relaxed max-w-[68ch]">
                    {exp.summary}
                  </motion.p>

                  {/* Detailed bullet points */}
                  {exp.details && exp.details.length > 0 && (
                    <motion.ul variants={stagger(0.06)} className="space-y-2.5 pt-2">
                      {exp.details.map((detail, idx) => (
                        <motion.li
                          key={idx}
                          variants={{
                            hidden: { opacity: 0, x: -12 },
                            show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_OUT } },
                          }}
                          className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed flex items-start gap-3"
                        >
                          <span className="text-zinc-400 dark:text-zinc-500 font-mono text-xs mt-1 shrink-0">•</span>
                          <span>{detail}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}

                  {/* Skills Chips */}
                  {exp.skills && exp.skills.length > 0 && (
                    <motion.div variants={stagger(0.04)} className="flex flex-wrap gap-2 pt-4">
                      {exp.skills.map((skill) => (
                        <motion.span 
                          key={skill}
                          variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } }}
                          className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-800/90 border border-zinc-200/80 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white hover:border-blue-400/60 dark:hover:border-blue-500/60 hover:-translate-y-0.5 font-mono text-xs transition-all duration-300"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
