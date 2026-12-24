import { motion } from "motion/react";
import { 
  ArrowUpRight, 
  ArrowRight, 
  Award,
  Code2,
  Monitor,
  MessageSquare,
  Wrench
} from "lucide-react";
import { jobs, certs, services, works, projects } from "../../data";
import {
  CountUp,
  EASE_OUT,
  Magnetic,
  Reveal,
  SectionLabel,
  SplitWords,
  SpotlightCard,
  StaggerGroup,
  fadeIn,
  fadeUp,
  pageMotionProps,
  spring,
  stagger,
} from "../ui/motion";

// Same divider pattern as before: matches the 2 / 3 / 5 column breakpoints
const STAT_BORDERS = ["border-r", "sm:border-r", "border-r", "sm:border-r", ""];

const featuredProjects = [...works, ...projects]
  .filter((project) => project.overview)
  .sort((a, b) => a.overview.order - b.overview.order);

const projectBackgrounds = {
  queue: "from-slate-800 to-[#456588] text-white",
  kinsena: "from-[#edf9f4] to-[#b9e3d6] dark:from-[#102622] dark:to-[#1e594d]",
  l2c: "from-[#eff8ff] to-[#b6d9f4] dark:from-[#122538] dark:to-[#285176]",
  basecamp: "from-[#f1f2ff] to-[#c4c9fa] dark:from-[#1b1e36] dark:to-[#393e78]",
};

function ProjectPreview({ project }: { project: typeof featuredProjects[number] }) {
  const { images, overview } = project;
  const screen = "absolute left-0 rounded-lg shadow-xl ring-1 ring-black/5";

  switch (overview.preview) {
    case "queue":
      return (
        <>
          <img src={images[0]} alt="" loading="lazy" decoding="async" className={`top-[10%] w-[85%] ${screen}`} />
          <img src={images[1]} alt="" loading="lazy" decoding="async" className="absolute right-0 top-0 w-[35%] [clip-path:inset(1.5%_5%_round_8%)]" />
        </>
      );
    case "l2c":
      return (
        <span className={`top-0 aspect-[8/5] w-full overflow-hidden ${screen}`}>
          <img src="/works/l2c/preview.webp" alt="" loading="lazy" decoding="async" className="size-full object-cover scale-[1.66]" />
        </span>
      );
    case "kinsena":
      return <img src={images[6]} alt="" loading="lazy" decoding="async" className={`top-0 w-full ${screen}`} />;
    case "basecamp":
      return <img src={images[1]} alt="" loading="lazy" decoding="async" className={`top-0 w-full ${screen}`} />;
  }
}

interface OverviewSectionProps {
  onNavigate?: (tab: string) => void;
  onSelectItem?: (item: any) => void;
}

export function OverviewSection({ onNavigate, onSelectItem }: OverviewSectionProps) {
  const stackPills = [
    "TypeScript", "Vue.js", "React", "Next.js", "Node.js", 
    "PHP", "CodeIgniter", "Laravel", "Django", "Flutter",
    "MySQL", "MariaDB", "Docker", "Prometheus", "Grafana",
    "Gemini", "Claude", "WordPress", "Ionic", 
    "Tailwind CSS", "Git", "AWS"
  ];

  const getServiceIcon = (name: string) => {
    if (name.includes("Hardware") || name.includes("Mobile & PC") || name.includes("Maintenance")) {
      return <Monitor className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />;
    }
    if (name.includes("Software") || name.includes("Systems Engineering")) {
      return <Code2 className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />;
    }
    return <Wrench className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />;
  };

  const getCertIcon = (cert: typeof certs[0]) => {
    if (cert.icon) {
      return (
        <img 
          src={cert.icon} 
          alt={cert.issuer} 
          className="w-8 h-8 object-contain" 
          width={32} 
          height={32} 
          loading="lazy" 
          decoding="async" 
        />
      );
    }
    return <Award className="w-8 h-8 text-zinc-800 dark:text-zinc-200" />;
  };

  const stats: { value: string; label: string; onClick?: () => void }[] = [
    { value: "4+ yrs", label: "Experience" },
    { value: "15+", label: "Projects", onClick: () => onNavigate?.("projects") },
    {
      value: "7+",
      label: "Certifications",
      onClick: () => document.getElementById("certifications-section")?.scrollIntoView({ behavior: "smooth" }),
    },
    { value: "4+", label: "Companies" },
    { value: "20+", label: "Tech Stack", onClick: () => onNavigate?.("stack") },
  ];

  const socials = [
    { label: "github", href: "https://github.com/rnmrqz-pmc", aria: "GitHub Profile", external: true },
    { label: "linkedin", href: "https://www.linkedin.com/in/ronmarquez/", aria: "LinkedIn Profile", external: true },
    { label: "email", href: "mailto:marquez.ronrons@gmail.com", aria: "Send email to Ron Marquez", external: false },
  ];

  const half = Math.ceil(stackPills.length / 2);
  const pillRows = [stackPills.slice(0, half), stackPills.slice(half)];

  const linkAction = (label: string, tab: string) => (
    <button
      onClick={() => onNavigate?.(tab)}
      className="group font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white flex items-center gap-1.5 transition-colors font-medium cursor-pointer"
    >
      <span className="link-underline">{label}</span>
      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );

  return (
    <motion.section 
      key="overview"
      {...pageMotionProps}
      className="max-w-4xl space-y-28"
    >
      {/* 01 — HERO INTRO */}
      <div className="space-y-14">
        <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-start">
          {/* Stylized Profile Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ ...spring, delay: 0.05 }}
            className="relative flex-shrink-0"
          >
            {/* rotating dashed orbit */}
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-3 rounded-[2rem] border border-dashed border-zinc-300/80 dark:border-zinc-700/80"
            />
            <SpotlightCard
              tilt
              variants={fadeIn}
              className="w-36 h-36 md:w-44 md:h-44 rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-md group"
            >
              <img 
                src="icons/user.webp" 
                alt="Ron Marquez" 
                width={176}
                height={176}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </SpotlightCard>
          </motion.div>

          {/* Bio & Socials */}
          <div className="space-y-6 flex-1">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" />
              systems developer · philippines
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-semibold text-zinc-900 dark:text-white tracking-[-0.045em] leading-[0.95]">
              <SplitWords text="Ron Marquez" delay={0.1} each={0.12} />
            </h1>
            
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger(0.12, 0.45)}
              className="space-y-4 text-zinc-600 dark:text-zinc-300 text-base md:text-lg leading-relaxed max-w-[60ch]"
            >
              <motion.p variants={fadeUp}>
                I&apos;m a systems developer. I build modern enterprise systems, web & mobile applications, and optimize digital business workflows.
              </motion.p>
              <motion.p variants={fadeUp}>
                Right now I&apos;m building scalable solutions and internal tools. I love turning complex business requirements into clean, automated systems people actually use.
              </motion.p>
            </motion.div>

            {/* Social Text Links with Arrows */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger(0.08, 0.7)}
              className="flex flex-wrap items-center gap-6 pt-2 font-mono text-sm"
            >
              {socials.map((s) => (
                <motion.div key={s.label} variants={fadeUp}>
                  <Magnetic strength={0.3}>
                    <a 
                      href={s.href}
                      target={s.external ? "_blank" : undefined}
                      rel={s.external ? "noopener noreferrer" : undefined}
                      aria-label={s.aria}
                      className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white flex items-center gap-1.5 transition-colors group font-medium py-1"
                    >
                      <span className="link-underline">{s.label}</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12 transition-transform duration-300" />
                    </a>
                  </Magnetic>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Metric / Stats Strip */}
        <StaggerGroup
          each={0.08}
          className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4 border-y border-zinc-200 dark:border-zinc-800 py-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              onClick={stat.onClick}
              className={`group px-4 py-2 ${STAT_BORDERS[i] ?? ""} border-zinc-200 dark:border-zinc-800 ${stat.onClick ? "cursor-pointer" : ""}`}
            >
              <div className={`text-2xl md:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white flex items-center gap-1 font-mono ${stat.onClick ? "group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" : ""}`}>
                <CountUp value={stat.value} />
                <ArrowUpRight size={14} className={`text-zinc-500 dark:text-zinc-400 ${stat.onClick ? "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" : ""}`} />
              </div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 mt-1 font-semibold">{stat.label}</div>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>

      {/* 02 — PROJECTS SECTION */}
      <div className="@container space-y-8">
        <SectionLabel index="02" title="projects" action={linkAction("ALL PROJECTS", "projects")} />

        <StaggerGroup each={0.08} className="grid grid-cols-1 gap-4 @xl:grid-cols-12">
          {featuredProjects.map((project) => {
            const { preview, summary, title } = { title: project.name, ...project.overview };
            const wide = preview === "queue" || preview === "basecamp";

            return (
              <SpotlightCard
                key={preview}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-linear-to-br shadow-xs transition-shadow hover:shadow-md dark:border-white/10 dark:text-white ${projectBackgrounds[preview]} ${wide ? "@xl:col-span-7" : "@xl:col-span-5"}`}
              >
                <button
                  type="button"
                  aria-labelledby={`project-${preview}`}
                  aria-describedby={`summary-${preview}`}
                  onClick={() => onSelectItem ? onSelectItem({ ...project, type: "project" }) : onNavigate?.("projects")}
                  className="relative flex flex-1 cursor-pointer flex-col rounded-2xl px-5 pt-5 text-left focus-visible:-outline-offset-4 @2xl:px-6 @2xl:pt-6"
                >
                  <span id={`project-${preview}`} className="pr-10 text-xl font-semibold tracking-tight text-balance @2xl:text-2xl">
                    {title}
                  </span>
                  <span className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full border border-current/15 bg-white/15 transition-colors group-hover:bg-white/35 @2xl:top-6 @2xl:right-6">
                    <ArrowUpRight size={17} aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:rotate-45" />
                  </span>
                  <span id={`summary-${preview}`} className="mt-1.5 mb-5 text-sm leading-relaxed text-pretty opacity-80 @2xl:mb-6">{summary}</span>
                  <span className={`relative mt-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1.5 ${wide ? "aspect-[5/2]" : "aspect-video"}`}>
                    <ProjectPreview project={project} />
                  </span>
                </button>
              </SpotlightCard>
            );
          })}
        </StaggerGroup>
      </div>

      {/* 03 — EXPERIENCE SECTION */}
      <div className="space-y-8">
        <SectionLabel index="03" title="experience" action={linkAction("FULL HISTORY", "experience")} />

        {/* Experience Compact Timeline List */}
        <StaggerGroup each={0.08} className="@container space-y-1">
          {jobs.map((job) => (
            <motion.div 
              key={job.company + job.position}
              variants={fadeUp}
              onClick={() => onNavigate?.("experience")}
              className="relative flex flex-col @xl:flex-row @xl:items-center justify-between gap-x-4 py-4 px-4 rounded-xl cursor-pointer group overflow-hidden"
            >
              {/* hover wash that sweeps in from the left */}
              <span aria-hidden className="absolute inset-0 rounded-xl bg-white/90 dark:bg-zinc-800/50 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              <div className="relative flex items-center gap-6">
                <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400 font-medium w-16 tabular-nums">
                  {job.start.split(/\s+/)[1] || job.start}
                </span>
                <span className="font-semibold text-zinc-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-all duration-300 group-hover:translate-x-1">
                  {job.position}
                </span>
              </div>
              <div className="relative text-zinc-600 dark:text-zinc-400 font-mono text-xs mt-1 @xl:mt-0 flex items-center gap-2">
                <span className="font-medium text-zinc-800 dark:text-zinc-200">{job.company}</span>
                {job.location && (
                  <>
                    <span>·</span>
                    <span>{job.location}</span>
                  </>
                )}
                <ArrowRight size={13} className="hidden @xl:block opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </StaggerGroup>

        {/* STACK CHIPS — two marquee rows drifting in opposite directions */}
        <Reveal className="pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-semibold">
              STACK
            </h3>
            {linkAction("VIEW ALL", "stack")}
          </div>

          <div className="space-y-3 mask-fade-x overflow-hidden group/marquee">
            {pillRows.map((row, r) => (
              <div
                key={r}
                className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused]"
                style={r === 1 ? { animationDirection: "reverse", animationDuration: "44s" } : undefined}
              >
                {[0, 1].map((copy) => (
                  <div key={copy} aria-hidden={copy === 1} className="flex gap-2.5 pr-2.5">
                    {row.map((skill) => (
                      <span 
                        key={skill + copy}
                        className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-zinc-800/90 border border-zinc-200/80 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white hover:border-blue-400/60 dark:hover:border-blue-500/60 hover:-translate-y-0.5 font-mono text-xs transition-all duration-300 whitespace-nowrap"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <button 
            onClick={() => onNavigate?.("stack")}
            className="px-3.5 py-1.5 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-500 font-mono text-xs transition-colors cursor-pointer"
          >
            + more
          </button>
        </Reveal>
      </div>

      {/* 04 — CERTIFICATIONS */}
      <div id="certifications-section" className="space-y-8 scroll-mt-8">
        <SectionLabel
          index="04"
          title="certifications"
          action={
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-medium">
              7 Official Certifications
            </span>
          }
        />

        {/* Certification Cards Grid */}
        <StaggerGroup each={0.07} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certs.map((cert) => (
            <SpotlightCard
              key={cert.title}
              className="bg-white dark:bg-[#121826] p-8 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:shadow-lg hover:shadow-blue-900/5 transition-shadow flex flex-col items-center text-center justify-start group"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 p-3">
                {getCertIcon(cert)}
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors leading-snug">
                  {cert.title}
                </h3>
                <div className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 uppercase tracking-wider font-medium">
                  {cert.issuer}
                </div>
                <div className="text-[10px] font-mono text-zinc-600 dark:text-zinc-400 font-semibold">
                  {cert.issued}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </StaggerGroup>
      </div>

      {/* 05 — SERVICES / HIGHLIGHTS (Commented out)
      <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-semibold">
            05 — services
          </h2>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate?.("services")}
              className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white flex items-center gap-1.5 transition-colors font-medium cursor-pointer"
            >
              <span>ALL SERVICES</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={service.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => onNavigate?.("services")}
              className="bg-white dark:bg-[#121826] p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:border-zinc-400 dark:hover:border-zinc-600 hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4 text-zinc-800 dark:text-zinc-200">
                  {getServiceIcon(service.name)}
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-4 group-hover:text-black dark:group-hover:text-blue-400 transition-colors">
                  {service.name}
                </h3>
                <ul className="space-y-2 mb-6">
                  {service.jobs.map(job => (
                    <li key={job.title} className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed flex items-start gap-2">
                      <span className="text-zinc-500 dark:text-zinc-400">•</span>
                      <span>{job.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      */}
    </motion.section>
  );
}

