import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  animate,
  type Variants,
  type Transition,
} from "motion/react";
import { ReactNode, useEffect, useRef, MouseEvent, useState } from "react";

/* ------------------------------------------------------------------ */
/* Shared motion language: one set of springs and easings site-wide.   */
/* Only transform and opacity are animated (blur flickers in Chrome).  */
/* ------------------------------------------------------------------ */

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const spring: Transition = { type: "spring", stiffness: 260, damping: 30, mass: 0.8 };
export const softSpring: Transition = { type: "spring", stiffness: 140, damping: 22 };
export const snappy: Transition = { type: "spring", stiffness: 500, damping: 35 };

/** Page-level transition used by every tab section. */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT, staggerChildren: 0.06, delayChildren: 0.04 },
  },
  exit: { opacity: 0, y: -12, transition: { duration: 0.15, ease: "easeIn" } },
};

export const pageMotionProps = {
  variants: pageVariants,
  initial: "initial",
  animate: "animate",
  exit: "exit",
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: EASE_OUT } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 12 },
  show: { opacity: 1, scale: 1, y: 0, transition: spring },
};

export const stagger = (each = 0.06, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
});

const VIEWPORT = { once: true, amount: 0.15 } as const;

/** Reveal its children once they scroll into view. */
export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "header";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Container that staggers its <motion.*> children (with variants) into view. */
export function StaggerGroup({
  children,
  className,
  each = 0.06,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  each?: number;
  delay?: number;
  as?: "div" | "ul" | "nav";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={stagger(each, delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </Tag>
  );
}

/** Splits text into words that rise in one after another. */
export function SplitWords({
  text,
  className,
  delay = 0,
  each = 0.08,
}: {
  text: string;
  className?: string;
  delay?: number;
  each?: number;
}) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="show"
      variants={stagger(each, delay)}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={word + i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 0.7, ease: EASE_OUT } },
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/**
 * Counts up to the number inside `value` when scrolled into view,
 * keeping any prefix/suffix, e.g. "15+" or "3+ yrs".
 */
export function CountUp({ value, className, duration = 1.4 }: { value: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? parseInt(match[2], 10) : 0;
  const [display, setDisplay] = useState(match ? `${match[1]}0${match[3]}` : value);

  useEffect(() => {
    if (!inView || !match) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, target, {
      duration,
      ease: EASE_OUT,
      onUpdate: (v) => setDisplay(`${match[1]}${Math.round(v)}${match[3]}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {display}
    </span>
  );
}

/**
 * Card surface with a cursor-following spotlight border and a gentle lift.
 * The light is a CSS radial gradient driven by --mx/--my (no blur filters).
 */
export function SpotlightCard({
  children,
  className = "",
  onClick,
  variants = scaleIn,
  tilt = false,
  lift = true,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variants?: Variants;
  tilt?: boolean;
  lift?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 20 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tilt) {
      ry.set(((x / r.width) - 0.5) * 6);
      rx.set(-((y / r.height) - 0.5) * 6);
    }
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      whileHover={lift ? { y: -4 } : undefined}
      whileTap={onClick ? { scale: 0.985 } : undefined}
      transition={spring}
      style={tilt ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      className={`spotlight ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Element that leans toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.25, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 });
  const sy = useSpring(y, { stiffness: 250, damping: 18 });

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Section heading row ("02 — projects") with a line that draws in. */
export function SectionLabel({ index, title, action }: { index: string; title: string; action?: ReactNode }) {
  return (
    <Reveal variants={stagger(0.08)} className="relative flex items-center justify-between pb-4">
      <motion.h2
        variants={fadeUp}
        className="font-mono text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-semibold flex items-center gap-3"
      >
        <span className="text-zinc-400 dark:text-zinc-500 tabular-nums">{index}</span>
        <span className="h-px w-6 bg-zinc-300 dark:bg-zinc-700" />
        <span>{title}</span>
      </motion.h2>
      {action && <motion.div variants={fadeIn}>{action}</motion.div>}
      <motion.span
        aria-hidden
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 0.9, ease: EASE_OUT } },
        }}
        className="absolute left-0 right-0 bottom-0 h-px origin-left bg-zinc-200 dark:bg-zinc-800"
      />
    </Reveal>
  );
}

/** Page title with a word-by-word rise and an optional lede. */
export function PageHeader({ title, lede, center = false }: { title: string; lede?: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : undefined}>
      <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.02] text-zinc-900 dark:text-white mb-5 text-balance">
        <SplitWords text={title} />
      </h2>
      {lede && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.25 }}
          className={`text-zinc-600 dark:text-zinc-300 text-base md:text-lg leading-relaxed max-w-[62ch] text-pretty ${center ? "mx-auto" : ""}`}
        >
          {lede}
        </motion.p>
      )}
    </div>
  );
}
